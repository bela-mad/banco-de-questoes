const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');
const sizeOf = require('image-size').default || require('image-size');
const { Op } = require('sequelize');
const {
    Assunto,
    ConteudoQuestao,
    ConteudoResposta,
    Questao,
    QuestaoResposta,
    Resposta,
    Subassunto,
    sequelize
} = require('../models');

const ARQUIVO_PLANILHA = path.resolve(__dirname, 'data', 'questoes_simulacomp.xlsx');
const DIRETORIO_IMAGENS = path.resolve(__dirname, '..', 'public', 'imagens', 'questoes');
const NIVEIS_VALIDOS = new Set(['facil', 'medio', 'dificil']);
const TIPOS_RESPOSTA_VALIDOS = new Set(['discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f']);
const TIPOS_CONTEUDO_VALIDOS = new Set(['texto', 'imagem']);
const CAMINHO_IMAGEM_VALIDO = /^imagens\/questoes\/([A-Za-z0-9][A-Za-z0-9._-]*\.(?:png|jpe?g|gif|webp))$/i;

function normalizarValorCelula(valor) {
    if (valor === null || valor === undefined) return null;
    if (typeof valor !== 'object') return valor;
    if (Array.isArray(valor.richText)) return valor.richText.map((parte) => parte.text ?? '').join('');
    if (valor.text && typeof valor.text === 'object' && Array.isArray(valor.text.richText)) {
        return valor.text.richText.map((parte) => parte.text ?? '').join('');
    }
    if (typeof valor.text === 'string') return valor.text;
    if (Object.prototype.hasOwnProperty.call(valor, 'result')) return valor.result;
    return valor;
}

function normalizarTexto(valor) {
    if (valor === null || valor === undefined) return null;
    const texto = String(valor).trim();
    return texto || null;
}

function parseJsonRobusto(valor) {
    if (valor === null || valor === undefined) return null;
    if (Array.isArray(valor) || typeof valor === 'number' || typeof valor === 'boolean') return valor;
    const texto = normalizarTexto(valor);
    if (!texto) return null;
    try {
        const parsed = JSON.parse(texto);
        if (typeof parsed !== 'string') return parsed;
        try {
            return JSON.parse(parsed);
        } catch {
            return parsed;
        }
    } catch {
        return null;
    }
}

function normalizarIds(valor) {
    if (!normalizarTexto(valor)) return [];
    const ids = String(valor).split(',').map((item) => Number.parseInt(item.trim(), 10));
    if (ids.some((id) => !Number.isSafeInteger(id) || id <= 0)) return null;
    return [...new Set(ids)].sort((a, b) => a - b);
}

function normalizarConteudo(conteudo) {
    if (!conteudo || typeof conteudo !== 'object' || Array.isArray(conteudo)) return null;
    const tamanho = conteudo.tamanho === null || conteudo.tamanho === undefined || conteudo.tamanho === ''
        ? null
        : Number.parseInt(conteudo.tamanho, 10);
    return {
        tipo_conteudo: normalizarTexto(conteudo.tipo_conteudo),
        texto: normalizarTexto(conteudo.texto),
        descricao: normalizarTexto(conteudo.descricao),
        caminho: normalizarTexto(conteudo.caminho)?.replace(/\\/g, '/') ?? null,
        hash: normalizarTexto(conteudo.hash),
        tamanho,
        ordem: Number.parseInt(conteudo.ordem, 10)
    };
}

function validarConteudos(valor, local, erros) {
    const conteudos = parseJsonRobusto(valor);
    if (!Array.isArray(conteudos) || conteudos.length === 0) {
        erros.push(`${local}: esperado um array JSON de conteúdos não vazio.`);
        return null;
    }

    const normalizados = conteudos.map(normalizarConteudo);
    normalizados.forEach((conteudo, indice) => {
        const campo = `${local}, conteúdo ${indice + 1}`;
        if (!conteudo) {
            erros.push(`${campo}: conteúdo inválido.`);
            return;
        }
        if (!TIPOS_CONTEUDO_VALIDOS.has(conteudo.tipo_conteudo)) {
            erros.push(`${campo}: tipo_conteudo deve ser texto ou imagem.`);
        }
        if (!Number.isSafeInteger(conteudo.ordem) || conteudo.ordem < 0) {
            erros.push(`${campo}: ordem deve ser um inteiro não negativo.`);
        }
        if (conteudo.tipo_conteudo === 'texto' && !conteudo.texto) {
            erros.push(`${campo}: conteúdo de texto vazio.`);
        }
        if (conteudo.tipo_conteudo === 'imagem') {
            const correspondencia = conteudo.caminho?.match(CAMINHO_IMAGEM_VALIDO);
            if (!correspondencia) {
                erros.push(`${campo}: use um caminho no formato imagens/questoes/arquivo.ext.`);
            } else {
                const nomeArquivo = correspondencia[1];
                const caminhoImagem = path.join(DIRETORIO_IMAGENS, nomeArquivo);
                if (!fs.existsSync(caminhoImagem) || !fs.statSync(caminhoImagem).isFile()) {
                    erros.push(`${campo}: imagem não encontrada em public/imagens/questoes/${nomeArquivo}.`);
                } else {
                    try {
                        const buffer = fs.readFileSync(caminhoImagem);
                        const dimensoes = sizeOf(buffer);
                        if (!dimensoes.width || !dimensoes.height) throw new Error('dimensões inválidas');
                        conteudo.hash = crypto.createHash('sha256').update(buffer).digest('hex');
                        conteudo.tamanho = buffer.length;
                    } catch {
                        erros.push(`${campo}: o arquivo ${nomeArquivo} não é uma imagem válida.`);
                    }
                }
            }
        }
    });
    return normalizados;
}

function obterRespostas(valor) {
    const parsed = parseJsonRobusto(valor);
    if (parsed === null) return null;
    return Array.isArray(parsed) ? parsed : [parsed];
}

function assinaturaQuestao(questao) {
    const simplificar = (conteudo) => ({
        tipo_conteudo: conteudo.tipo_conteudo,
        texto: conteudo.texto ?? null,
        descricao: conteudo.descricao ?? null,
        caminho: conteudo.caminho ?? null,
        ordem: Number(conteudo.ordem)
    });
    const conteudos = [...questao.conteudos].sort((a, b) => a.ordem - b.ordem).map(simplificar);
    const respostas = [...questao.respostas]
        .map((resposta) => [...resposta.conteudos].sort((a, b) => a.ordem - b.ordem).map(simplificar))
        .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    const canonico = JSON.stringify({
        nivel_dificuldade: questao.nivel_dificuldade,
        tipo_resposta: questao.tipo_resposta,
        fonte: questao.fonte,
        conteudos,
        respostas
    });
    return crypto.createHash('sha256').update(canonico).digest('hex');
}

async function lerPrimeiraAba() {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(ARQUIVO_PLANILHA);
    const planilha = workbook.worksheets[0];
    if (!planilha) throw new Error('A planilha não possui uma primeira aba.');

    const cabecalhos = [];
    planilha.getRow(1).eachCell({ includeEmpty: true }, (cell, coluna) => {
        cabecalhos[coluna] = normalizarTexto(normalizarValorCelula(cell.value));
    });

    const linhas = [];
    for (let numero = 2; numero <= planilha.rowCount; numero += 1) {
        const dados = {};
        planilha.getRow(numero).eachCell({ includeEmpty: true }, (cell, coluna) => {
            const chave = cabecalhos[coluna];
            if (chave) dados[chave] = normalizarValorCelula(cell.value);
        });
        const possuiValor = Object.values(dados).some((valor) => normalizarTexto(valor));
        if (possuiValor) linhas.push({ numero, dados });
    }
    return { nome: planilha.name, linhas };
}

function validarLinhas(nomeAba, linhas) {
    const erros = [];
    const questoes = [];
    const assinaturas = new Map();
    let duplicadas = 0;

    for (const { numero, dados } of linhas) {
        const local = `${nomeAba}, linha ${numero}`;
        const nivel = normalizarTexto(dados.nivel_dificuldade)?.toLowerCase();
        const tipoResposta = normalizarTexto(dados.tipo_resposta)?.toLowerCase();
        const fonte = normalizarTexto(dados.fonte);
        const assuntoIds = normalizarIds(dados.assunto_ids);
        const subassuntoIds = normalizarIds(dados.subassunto_ids);

        if (!NIVEIS_VALIDOS.has(nivel)) erros.push(`${local}: nível de dificuldade inválido.`);
        if (!TIPOS_RESPOSTA_VALIDOS.has(tipoResposta)) erros.push(`${local}: tipo de resposta inválido.`);
        if (!fonte) erros.push(`${local}: fonte é obrigatória.`);
        if (assuntoIds === null) erros.push(`${local}: assunto_ids contém valor inválido.`);
        if (subassuntoIds === null) erros.push(`${local}: subassunto_ids contém valor inválido.`);

        const conteudos = validarConteudos(dados.conteudos_questao, `${local}, questão`, erros);
        const respostasBrutas = obterRespostas(dados.respostas);
        if (!Array.isArray(respostasBrutas) || respostasBrutas.length === 0) {
            erros.push(`${local}: respostas deve conter ao menos uma resposta.`);
            continue;
        }
        const respostas = respostasBrutas.map((resposta, indice) => ({
            conteudos: validarConteudos(
                Array.isArray(resposta?.conteudos) ? resposta.conteudos : [resposta?.conteudos],
                `${local}, resposta ${indice + 1}`,
                erros
            )
        }));

        if (!conteudos || respostas.some((resposta) => !resposta.conteudos)
            || assuntoIds === null || subassuntoIds === null || !fonte
            || !NIVEIS_VALIDOS.has(nivel) || !TIPOS_RESPOSTA_VALIDOS.has(tipoResposta)) continue;

        const questao = {
            local,
            nivel_dificuldade: nivel,
            tipo_resposta: tipoResposta,
            fonte,
            assuntoIds,
            subassuntoIds,
            conteudos,
            respostas
        };
        questao.assinatura = assinaturaQuestao(questao);
        if (assinaturas.has(questao.assinatura)) {
            duplicadas += 1;
            erros.push(`${local}: questão duplicada de ${assinaturas.get(questao.assinatura)}.`);
        } else {
            assinaturas.set(questao.assinatura, local);
            questoes.push(questao);
        }
    }
    return { duplicadas, erros, questoes };
}

async function validarReferencias(questoes) {
    const assuntoIds = [...new Set(questoes.flatMap((questao) => questao.assuntoIds))];
    const subassuntoIds = [...new Set(questoes.flatMap((questao) => questao.subassuntoIds))];
    const [assuntos, subassuntos] = await Promise.all([
        Assunto.findAll({ attributes: ['id'], where: { id: { [Op.in]: assuntoIds }, }, raw: true }),
        Subassunto.findAll({ attributes: ['id'], where: { id: { [Op.in]: subassuntoIds }, }, raw: true })
    ]);
    const assuntosEncontrados = new Set(assuntos.map((item) => Number(item.id)));
    const subassuntosEncontrados = new Set(subassuntos.map((item) => Number(item.id)));
    const erros = [];
    for (const questao of questoes) {
        const ausentesAssuntos = questao.assuntoIds.filter((id) => !assuntosEncontrados.has(id));
        const ausentesSubassuntos = questao.subassuntoIds.filter((id) => !subassuntosEncontrados.has(id));
        if (ausentesAssuntos.length) erros.push(`${questao.local}: assuntos inexistentes: ${ausentesAssuntos.join(', ')}.`);
        if (ausentesSubassuntos.length) erros.push(`${questao.local}: subassuntos inexistentes: ${ausentesSubassuntos.join(', ')}.`);
    }
    return erros;
}

async function obterAssinaturasExistentes() {
    const existentes = await Questao.findAll({
        attributes: ['nivel_dificuldade', 'tipo_resposta', 'fonte'],
        include: [
            { model: ConteudoQuestao, as: 'conteudos_questoes' },
            {
                model: Resposta,
                as: 'respostas',
                through: { attributes: [] },
                include: [{ model: ConteudoResposta, as: 'conteudos_respostas' }]
            }
        ]
    });
    return new Set(existentes.map((questao) => assinaturaQuestao({
        nivel_dificuldade: questao.nivel_dificuldade,
        tipo_resposta: questao.tipo_resposta,
        fonte: questao.fonte,
        conteudos: questao.conteudos_questoes.map((conteudo) => conteudo.get({ plain: true })),
        respostas: questao.respostas.map((resposta) => ({
            conteudos: resposta.conteudos_respostas.map((conteudo) => conteudo.get({ plain: true }))
        }))
    })));
}

async function inserirQuestao(questao, transaction) {
    const registro = await Questao.create({
        nivel_dificuldade: questao.nivel_dificuldade,
        tipo_resposta: questao.tipo_resposta,
        fonte: questao.fonte
    }, { transaction });

    for (const conteudo of questao.conteudos) {
        await ConteudoQuestao.create({ ...conteudo, questao_id: registro.id }, { transaction });
    }
    await registro.setAssuntos(questao.assuntoIds, { transaction });
    await registro.setSubassuntos(questao.subassuntoIds, { transaction });

    for (const respostaPlanilha of questao.respostas) {
        const resposta = await Resposta.create({ tipo_resposta: questao.tipo_resposta }, { transaction });
        await QuestaoResposta.create({ questao_id: registro.id, resposta_id: resposta.id }, { transaction });
        for (const conteudo of respostaPlanilha.conteudos) {
            await ConteudoResposta.create({ ...conteudo, resposta_id: resposta.id }, { transaction });
        }
    }
}

async function importarQuestoes() {
    const { nome, linhas } = await lerPrimeiraAba();
    const validacao = validarLinhas(nome, linhas);
    console.log(`Questões válidas: ${validacao.questoes.length}.`);
    if (validacao.duplicadas) console.log(`Questões duplicadas na planilha: ${validacao.duplicadas}.`);
    if (validacao.erros.length) {
        validacao.erros.forEach((erro) => console.error(`- ${erro}`));
        throw new Error('Planilha inválida. Nenhuma alteração foi feita no banco.');
    }

    sequelize.options.logging = false;
    await sequelize.authenticate();
    const errosReferencias = await validarReferencias(validacao.questoes);
    if (errosReferencias.length) {
        errosReferencias.forEach((erro) => console.error(`- ${erro}`));
        throw new Error('Referências inválidas. Nenhuma alteração foi feita no banco.');
    }

    const existentes = await obterAssinaturasExistentes();
    const novas = validacao.questoes.filter((questao) => !existentes.has(questao.assinatura));
    console.log(`Questões já existentes: ${validacao.questoes.length - novas.length}.`);
    console.log(`Questões novas: ${novas.length}.`);
    if (!novas.length) return;

    await sequelize.transaction(async (transaction) => {
        for (const questao of novas) await inserirQuestao(questao, transaction);
    });
    console.log(`Importação concluída: ${novas.length} questão(ões) inserida(s).`);
}

if (require.main === module) {
    importarQuestoes()
        .catch((erro) => {
            console.error('Erro na importação:', erro.message);
            process.exitCode = 1;
        })
        .finally(() => sequelize.close());
}

module.exports = { assinaturaQuestao, importarQuestoes, normalizarIds, parseJsonRobusto, validarLinhas };
