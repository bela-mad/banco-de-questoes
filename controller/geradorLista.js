const { gerarPDF } = require('../services/gerarPDF');
const { gerarDOCX } = require('../services/gerarDOCX');
const fs = require('fs');
const path = require('path');
const sanitize = require('sanitize-filename');
const { Questao } = require('../models');
const { include, validarId } = require('../services/adminQuestaoService');

const TEMP_DIR = path.resolve(__dirname, '..', 'temp');

function isPathDentroDeTemp(caminhoArquivo) {
  const resolvido = path.resolve(caminhoArquivo);
  const prefixo = TEMP_DIR + path.sep;
  if (process.platform === 'win32') {
    return resolvido.toLowerCase().startsWith(prefixo.toLowerCase());
  }
  return resolvido.startsWith(prefixo);
}

function normalizarNomeDownload(nomeLista, extensao) {
  const base = sanitize(nomeLista || 'Lista_de_Exercicios')
    .replace(/[\r\n\t\f\v]+/g, ' ')
    .replace(/"+/g, '')
    .trim()
    .substring(0, 100);

  const safeBase = base.length > 0 ? base : 'Lista_de_Exercicios';
  return `${safeBase}.${extensao}`;
}

const FORMATOS_SUPORTADOS = {
  pdf: { gerar: gerarPDF, contentType: 'application/pdf' },
  docx: { gerar: gerarDOCX, contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
};

const LIMITE_MAX_QUESTOES = 30;
const TIMEOUT_GERACAO = 30000; // 30 segundos de timeout
const TEMPO_MINIMO_ENTRE_REQUISICOES_MS = 2000; // 2 segundos entre requisições do mesmo usuário
const LIMITE_CACHE_IPS = 5000;

// Cache para rastrear última requisição por IP (proteção contra abuso)
const ultimasRequisicoes = new Map();

function validarIntervaloRequisicao(ip) {
  const agora = Date.now();
  const ultimaRequisicao = ultimasRequisicoes.get(ip) || 0;
  const diferenca = agora - ultimaRequisicao;

  // Evita crescimento ilimitado em cenários com muitos IPs distintos
  if (!ultimasRequisicoes.has(ip) && ultimasRequisicoes.size >= LIMITE_CACHE_IPS) {
    const ipMaisAntigo = ultimasRequisicoes.keys().next().value;
    if (ipMaisAntigo) ultimasRequisicoes.delete(ipMaisAntigo);
  }

  if (diferenca < TEMPO_MINIMO_ENTRE_REQUISICOES_MS) {
    return false;
  }

  ultimasRequisicoes.set(ip, agora);
  return true;
}

function executarComTimeout(promise, timeout) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Operação expirou. Tente novamente.')), timeout)
    )
  ]);
}

async function gerarListaMultiFormato(req, res) {
  try {
    // Validação de intervalo mínimo entre requisições
    const clientIp = req.ip || req.connection.remoteAddress;
    if (!validarIntervaloRequisicao(clientIp)) {
      return res.status(429).json({
        error: 'Requisições muito frequentes. Aguarde alguns segundos...'
      });
    }

    let { comGabarito, nomeLista, questoes, formatos, quantidade } = req.body;

    if (!Array.isArray(formatos) || formatos.length === 0) {
      return res.status(400).json({ error: 'Selecione ao menos um formato válido.' });
    }

    if (!Array.isArray(questoes) || questoes.length === 0) {
      return res.status(400).json({ error: 'Nenhuma questão selecionada.' });
    }

    if (formatos.length > 2) {
      return res.status(400).json({ error: 'Máximo de 2 formatos por requisição.' });
    }

    // Validar que todos os formatos são suportados
    const formatosValidos = formatos.every(f => f in FORMATOS_SUPORTADOS);
    if (!formatosValidos) {
      return res.status(400).json({ error: 'Um ou mais formatos inválidos.' });
    }

    // Sanitizar nome da lista
    nomeLista = sanitize(nomeLista || 'Lista_de_Exercicios');

    // Validar tamanho do nome
    if (nomeLista.length > 100) {
      nomeLista = nomeLista.substring(0, 100);
    }

    // Validar quantidade de questões
    const qntdValidada = Math.min(
      Math.max(1, parseInt(quantidade) || questoes.length),
      questoes.length,
      LIMITE_MAX_QUESTOES
    );

    let ids;
    try {
      ids = questoes.slice(0, qntdValidada).map((questao) => validarId(questao.id ?? questao.questao_id ?? questao));
    } catch {
      return res.status(400).json({ mensagem: 'IDs de questões inválidos.' });
    }
    const disponiveis = await Questao.findAll({ where: { id: ids, status: 'aprovada', ativo: true }, include });
    if (disponiveis.length !== new Set(ids).size) {
      return res.status(400).json({ mensagem: 'Uma ou mais questões não estão aprovadas e ativas.' });
    }
    const questoesSelecionadas = ids.map((id) => disponiveis.find((questao) => Number(questao.id) === id));

    const arquivosProcessados = {};

    // Processar cada formato com timeout
    for (const formato of formatos) {
      const config = FORMATOS_SUPORTADOS[formato];
      if (!config) continue;

      try {
        const caminho = await executarComTimeout(
          config.gerar(questoesSelecionadas, nomeLista, comGabarito),
          TIMEOUT_GERACAO
        );

        if (caminho && isPathDentroDeTemp(caminho)) {
          arquivosProcessados[formato] = {
            caminho,
            contentType: config.contentType
          };
        }
      } catch (err) {
        console.error(`[ERRO_GERACAO_${formato.toUpperCase()}]:`, err.message);
        // Continua para o próximo formato se um falhar
      }
    }

    if (Object.keys(arquivosProcessados).length === 0) {
      return res.status(500).json({ error: 'Erro ao gerar os arquivos. Tente novamente.' });
    }

    // Se for apenas um formato, faz o envio por Stream
    if (formatos.length === 1 && arquivosProcessados[formatos[0]]) {
      const formato = formatos[0];
      const { caminho, contentType } = arquivosProcessados[formato];

      if (!isPathDentroDeTemp(caminho)) {
        return res.status(400).json({ error: 'Arquivo gerado inválido.' });
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Disposition', `attachment; filename="${normalizarNomeDownload(nomeLista, formato)}"`);

      // Usar stream para economizar memória
      const stream = fs.createReadStream(caminho);
      stream.on('error', (err) => {
        console.error('[ERRO_STREAM]:', err);
        if (!res.headersSent) {
          res.status(500).json({ error: 'Erro ao transmitir arquivo.' });
        }
      });

      return stream.pipe(res);
    }

    // Se forem múltiplos formatos, faz o envio de URLs para download separado
    const downloadUrls = {};
    Object.entries(arquivosProcessados).forEach(([ext, info]) => {
      downloadUrls[ext] = `/downloads/${encodeURIComponent(path.basename(info.caminho))}`;
    });

    return res.json({
      success: true,
      message: 'Arquivos gerados com sucesso',
      downloadUrls
    });

  } catch (err) {
    console.error('[ERRO_GERADOR_LISTA]:', err);
    return res.status(500).json({ error: 'Erro interno no processamento da lista.' });
  }
}

async function baixarArquivo(req, res) {
  try {
    const { arquivoNoDisco } = req.params;
    const caminhoCompleto = path.join(TEMP_DIR, arquivoNoDisco);

    // Valida se o arquivo existe e se está dentro da pasta temp (Segurança)
    if (!fs.existsSync(caminhoCompleto) || !isPathDentroDeTemp(caminhoCompleto)) {
      return res.status(404).json({ error: 'Link de download expirado ou inválido.' });
    }

    const extensao = path.extname(arquivoNoDisco);
    const nomeLimpo = arquivoNoDisco.replace(/-[0-9]+-[a-f0-9]+\.[^.]+$/, extensao);

    const contentType = arquivoNoDisco.endsWith('.pdf')
      ? 'application/pdf'
      : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${nomeLimpo}"`);

    const stream = fs.createReadStream(caminhoCompleto);
    stream.pipe(res);

  } catch (err) {
    console.error('[ERRO_DOWNLOAD]:', err);
    res.status(500).json({ error: 'Erro ao processar o download.' });
  }
}

module.exports = { gerarListaMultiFormato, baixarArquivo };
