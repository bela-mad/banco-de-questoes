/**
 * Serviço de Limpeza de Arquivos Temporários
 * Mitiga CWE-770: Allocation of Resources Without Limits or Throttling
 * 
 * Este módulo gerencia limpeza automática de arquivos temporários para evitar
 * consumo indefinido de espaço em disco por ataques DoS.
 */

const fs = require('fs');
const path = require('path');

const CONFIG = {
  PASTA_TEMP: path.join(__dirname, '..', 'temp'),
  IDADE_MAXIMA_MS: 2 * 60 * 60 * 1000, // 2 horas
  INTERVALO_VERIFICACAO_MS: 30 * 60 * 1000, // 30 minutos
  TAMANHO_MAXIMO_PASTA_MB: 500, // 500MB máximo
};

/**
 * Limpa arquivos temporários expirados
 * @returns {Object} Resultado da limpeza
 */
function limparArquivosExpirados() {
  try {
    if (!fs.existsSync(CONFIG.PASTA_TEMP)) {
      fs.mkdirSync(CONFIG.PASTA_TEMP, { recursive: true });
      return { sucesso: true, deletados: 0, mensagem: 'Pasta temp criada' };
    }

    const agora = Date.now();
    const arquivos = fs.readdirSync(CONFIG.PASTA_TEMP);
    let deletados = 0;
    let erro = null;

    arquivos.forEach(arquivo => {
      try {
        const caminhoCompleto = path.join(CONFIG.PASTA_TEMP, arquivo);
        const stats = fs.statSync(caminhoCompleto);

        if (!stats.isFile()) return;

        const idade = agora - stats.mtimeMs;

        if (idade > CONFIG.IDADE_MAXIMA_MS) {
          fs.unlinkSync(caminhoCompleto);
          deletados++;
          console.log(`[LIMPEZA_TEMP] Arquivo removido: ${arquivo} (idade: ${Math.round(idade / 1000)}s)`);
        }
      } catch (err) {
        console.error(`[ERRO_LIMPEZA] Falha ao processar ${arquivo}:`, err.message);
        erro = err;
      }
    });

    return {
      sucesso: !erro,
      deletados,
      mensagem: erro ? `Limpeza parcial: ${deletados} deletados, 1 erro` : `Sucesso: ${deletados} arquivos deletados`
    };
  } catch (err) {
    console.error('[ERRO_LIMPEZA_GERAL]:', err);
    return {
      sucesso: false,
      deletados: 0,
      mensagem: 'Erro ao limpar arquivos',
      erro: err.message
    };
  }
}

/**
 * Verifica tamanho total da pasta temp
 * @returns {Object} Informações de tamanho
 */
function verificarTamanhoPasta() {
  try {
    if (!fs.existsSync(CONFIG.PASTA_TEMP)) {
      return { tamanhoMB: 0, limite: CONFIG.TAMANHO_MAXIMO_PASTA_MB, ultrapassou: false };
    }

    const arquivos = fs.readdirSync(CONFIG.PASTA_TEMP);
    let tamanhoTotal = 0;

    arquivos.forEach(arquivo => {
      try {
        const caminhoCompleto = path.join(CONFIG.PASTA_TEMP, arquivo);
        const stats = fs.statSync(caminhoCompleto);
        if (stats.isFile()) {
          tamanhoTotal += stats.size;
        }
      } catch (err) {
        console.error(`[ERRO_TAMANHO] ${arquivo}:`, err.message);
      }
    });

    const tamanhoMB = tamanhoTotal / (1024 * 1024);
    const ultrapassou = tamanhoMB > CONFIG.TAMANHO_MAXIMO_PASTA_MB;

    return {
      tamanhoMB: parseFloat(tamanhoMB.toFixed(2)),
      limite: CONFIG.TAMANHO_MAXIMO_PASTA_MB,
      ultrapassou,
      aviso: ultrapassou ? 'Pasta temp ultrapassou limite!' : null
    };
  } catch (err) {
    console.error('[ERRO_VERIFICAR_TAMANHO]:', err);
    return { tamanhoMB: 0, limite: CONFIG.TAMANHO_MAXIMO_PASTA_MB, erro: err.message };
  }
}

/**
 * Limpa agressivamente se a pasta ultrapassar o limite
 */
function limparPastaSeLimitado() {
  const info = verificarTamanhoPasta();

  if (info.ultrapassou) {
    console.warn('[AVISO] Tamanho de temp ultrapassado. Executando limpeza agressiva...');

    try {
      if (!fs.existsSync(CONFIG.PASTA_TEMP)) return;

      const arquivos = fs.readdirSync(CONFIG.PASTA_TEMP);
      const arquivosComData = arquivos
        .map(arquivo => {
          const caminhoCompleto = path.join(CONFIG.PASTA_TEMP, arquivo);
          const stats = fs.statSync(caminhoCompleto);
          return { arquivo, mtime: stats.mtimeMs, tamanho: stats.size, caminho: caminhoCompleto };
        })
        .filter(f => f.mtime) // garante que tem data
        .sort((a, b) => a.mtime - b.mtime); // ordena por mais antigo primeiro

      let tamanhoAtual = info.tamanhoMB;
      let deletados = 0;

      // Deleta os mais antigos até voltar ao limite
      for (const item of arquivosComData) {
        if (tamanhoAtual <= CONFIG.TAMANHO_MAXIMO_PASTA_MB * 0.8) break; // volta para 80%

        try {
          fs.unlinkSync(item.caminho);
          tamanhoAtual -= item.tamanho / (1024 * 1024);
          deletados++;
          console.log(`[LIMPEZA_AGRESSIVA] Deletado: ${item.arquivo}`);
        } catch (err) {
          console.error(`[ERRO] Falha ao deletar ${item.arquivo}:`, err.message);
        }
      }

      console.log(`[LIMPEZA_AGRESSIVA] ${deletados} arquivos removidos`);
      return { sucesso: true, deletados };
    } catch (err) {
      console.error('[ERRO_LIMPEZA_AGRESSIVA]:', err);
      return { sucesso: false, erro: err.message };
    }
  }

  return { sucesso: true, deletados: 0, mensagem: 'Dentro do limite' };
}

/**
 * Inicia verificação periódica automática
 * @param {number} intervalo - Intervalo em ms (default: 30 minutos)
 */
let intervaloId = null;

function iniciarVerificacaoAutomatica(intervalo = CONFIG.INTERVALO_VERIFICACAO_MS) {
  if (intervaloId) {
    console.warn('[LIMPEZA] Verificação automática já está ativa');
    return;
  }

  console.log(`[LIMPEZA] Iniciando verificação automática a cada ${intervalo / 60000} minutos`);

  intervaloId = setInterval(() => {
    try {
      limparArquivosExpirados();
      limparPastaSeLimitado();
    } catch (err) {
      console.error('[ERRO_VERIFICACAO_AUTOMATICA]:', err);
    }
  }, intervalo);

  // Permite que o processo não fique preso (não-critical task)
  if (intervaloId.unref) {
    intervaloId.unref();
  }
}

/**
 * Para a verificação automática
 */
function pararVerificacaoAutomatica() {
  if (intervaloId) {
    clearInterval(intervaloId);
    intervaloId = null;
    console.log('[LIMPEZA] Verificação automática parada');
  }
}

module.exports = {
  limparArquivosExpirados,
  verificarTamanhoPasta,
  limparPastaSeLimitado,
  iniciarVerificacaoAutomatica,
  pararVerificacaoAutomatica,
};
