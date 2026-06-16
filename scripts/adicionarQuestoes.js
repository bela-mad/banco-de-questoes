const ExcelJS = require('exceljs');
const { Questao, ConteudoQuestao, Resposta, QuestaoResposta, ConteudoResposta } = require('../models');
const sequelize = require('../models').sequelize;

function normalizarValorCelula(valor) {
    if (valor === null || valor === undefined) return null;

    if (typeof valor === 'object') {
        // ExcelJS RichText: { richText: [{ text: '...' }, ...] }
        if (Array.isArray(valor.richText)) {
            return valor.richText.map((p) => p.text ?? '').join('');
        }

        // Alguns casos aparecem como { text: { richText: [...] }, hyperlink: '...' }
        if (valor.text && typeof valor.text === 'object' && Array.isArray(valor.text.richText)) {
            return valor.text.richText.map((p) => p.text ?? '').join('');
        }

        // Hyperlink normal do ExcelJS: { text: '...', hyperlink: '...' }
        if (typeof valor.text === 'string') {
            return valor.text;
        }

        // Fórmulas: { formula: '...', result: ... }
        if (Object.prototype.hasOwnProperty.call(valor, 'result')) {
            return valor.result;
        }
    }

    return valor;
}

function parseJsonRobusto(valor) {
    if (valor === null || valor === undefined) return null;
    if (Array.isArray(valor) || typeof valor === 'number' || typeof valor === 'boolean') return valor;

    const texto = typeof valor === 'string' ? valor.trim() : String(valor).trim();
    if (!texto) return null;

    // 1ª tentativa
    try {
        const parsed = JSON.parse(texto);
        // Às vezes vem "stringificada" duas vezes
        if (typeof parsed === 'string') {
            try {
                return JSON.parse(parsed);
            } catch {
                return parsed;
            }
        }
        return parsed;
    } catch {
        return null;
    }
}

function normalizarFonte(valor) {
    if (valor === null || valor === undefined) return null;

    const fonte = String(valor).trim();
    return fonte.length > 0 ? fonte : null;
}

async function importarQuestoes() {
    try {
        // Inicializa o workbook do ExcelJS e lê o arquivo
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile('./scripts/data/questoes_simulacomp.xlsx');

        // Pega a primeira aba da planilha
        const planilha = workbook.worksheets[0];

        // Como o exceljs não tem sheet_to_json, montamos nosso próprio array
        const dados = [];
        const cabecalhos = [];

        // Lê a linha 1 para capturar o nome das colunas (chaves do JSON)
        planilha.getRow(1).eachCell((cell, colNumber) => {
            cabecalhos[colNumber] = cell.value;
        });

        // Lê as linhas com os dados reais e mapeia para os cabeçalhos
        planilha.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return; // Pula o cabeçalho

            const objetoLinha = {};
            row.eachCell((cell, colNumber) => {
                const chave = cabecalhos[colNumber];
                if (chave) {
                    objetoLinha[chave] = normalizarValorCelula(cell.value);
                }
            });
            dados.push(objetoLinha);
        });

        for (const [index, linha] of dados.entries()) {
            const transaction = await sequelize.transaction();
            try {
                // Validação dos dados obrigatórios
                if (!linha.nivel_dificuldade || !linha.tipo_resposta || !linha.conteudos_questao) {
                    throw new Error('Dados obrigatórios faltando');
                }

                // Questão
                const questao = await Questao.create({
                    nivel_dificuldade: linha.nivel_dificuldade,
                    tipo_resposta: linha.tipo_resposta,
                    fonte: normalizarFonte(linha.fonte)
                }, { transaction });

                // Conteúdos da questão
                const conteudos = parseJsonRobusto(linha.conteudos_questao) ?? linha.conteudos_questao;

                if (!Array.isArray(conteudos)) {
                    throw new Error('conteudos_questao inválido: esperado um array JSON');
                }

                for (const conteudo of conteudos) {
                    await ConteudoQuestao.create({
                        questao_id: questao.id,
                        tipo_conteudo: conteudo.tipo_conteudo,
                        texto: conteudo.texto || null,
                        descricao: conteudo.descricao || null,
                        caminho: conteudo.caminho || null,
                        hash: conteudo.hash || null,
                        tamanho: conteudo.tamanho || null,
                        ordem: conteudo.ordem
                    }, { transaction });
                }

                // Assuntos e subassuntos
                if (linha.assunto_ids) {
                    const assuntos = String(linha.assunto_ids).split(',').map(id => parseInt(id.trim()));
                    await questao.setAssuntos(assuntos, { transaction });
                }

                if (linha.subassunto_ids) {
                    const subassuntos = String(linha.subassunto_ids).split(',').map(id => parseInt(id.trim()));
                    await questao.setSubassuntos(subassuntos, { transaction });
                }

                // Respostas
                let respostaData = parseJsonRobusto(linha.respostas) ?? linha.respostas;

                // Se não for array, converte para array com um item
                if (respostaData && !Array.isArray(respostaData)) {
                    respostaData = [respostaData];
                }

                if (!Array.isArray(respostaData)) {
                    throw new Error('respostas inválidas: esperado um array JSON');
                }

                for (const respostaJSON of respostaData) {
                    const resposta = await Resposta.create({
                        tipo_resposta: linha.tipo_resposta
                    }, { transaction });

                    await QuestaoResposta.create({
                        questao_id: questao.id,
                        resposta_id: resposta.id,
                        correta: true // Assume que é o gabarito
                    }, { transaction });

                    // Garante que conteudos seja um array
                    const conteudosResposta = Array.isArray(respostaJSON.conteudos)
                        ? respostaJSON.conteudos
                        : [respostaJSON.conteudos];

                    for (const conteudoResp of conteudosResposta) {
                        await ConteudoResposta.create({
                            resposta_id: resposta.id,
                            tipo_conteudo: conteudoResp.tipo_conteudo,
                            texto: conteudoResp.texto || null,
                            descricao: conteudoResp.descricao || null,
                            caminho: conteudoResp.caminho || null,
                            hash: conteudoResp.hash || null,
                            tamanho: conteudoResp.tamanho || null,
                            ordem: conteudoResp.ordem
                        }, { transaction });
                    }
                }
                await transaction.commit();
            } catch (err) {
                await transaction.rollback();
                console.error(`Erro ao inserir questão ${index + 1}:`, err.message);
                console.error('Dados da linha:', JSON.stringify(linha, null, 2));
            }
        }
    } catch (err) {
        console.error('Erro fatal:', err);
        process.exit(1);
    }
}

importarQuestoes().catch(err => {
    console.error('Erro na execução:', err);
    process.exit(1);
});