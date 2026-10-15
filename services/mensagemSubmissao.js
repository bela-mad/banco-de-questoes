const path = require('path');
const crypto = require('crypto');
const hashToken = token => crypto.createHash('sha256').update(token).digest('hex');
function linkCorrecao(token) {
  const url = new URL(process.env.FRONTEND_URL);
  if (!['http:', 'https:'].includes(url.protocol) || (process.env.NODE_ENV === 'production' && url.protocol !== 'https:')) throw new Error('URL pública inválida');
  url.pathname = `${url.pathname.replace(/\/$/, '')}/corrigir-submissao`;
  url.search = '';
  url.hash = token;
  return url.href;
}
const escapar = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
function mensagem(notificacao, nome, link) {
  const textos = {
    aprovada: { titulo: 'Sua questão foi aprovada!', descricao: 'Sua contribuição foi analisada e aprovada pela equipe. A questão já está disponível no acervo do SimulaComp.', final: 'Obrigada por contribuir com os estudos de outras pessoas!' },
    rejeitada: { titulo: 'Resultado da análise da sua questão', descricao: 'Após a análise da equipe, sua questão não foi aprovada para inclusão no acervo. Confira abaixo o motivo dessa decisão.', final: 'Agradecemos sua contribuição. Você pode considerar as orientações da equipe e enviar uma nova questão pela plataforma.' },
    ajustes_solicitados: { titulo: 'Sua questão precisa de ajustes', descricao: 'Analisamos sua contribuição e identificamos alguns pontos que precisam ser corrigidos antes de uma nova avaliação.', final: 'Após o envio das correções, sua questão voltará para análise. Obrigada por colaborar com o SimulaComp!' },
  };
  const copy = textos[notificacao.decisao];
  if (!copy) throw new Error('Decisão inválida');
  if (notificacao.decisao === 'ajustes_solicitados' && !/^https?:\/\//i.test(link || '')) throw new Error('Link de correção inválido');
  const linhas = [`Olá, ${nome}!`, '', copy.descricao];
  const blocos = [];
  const bloco = (titulo, conteudo) => {
    if (!conteudo) return;
    linhas.push('', `${titulo}:`, conteudo);
    blocos.push(`<div style="margin:20px 0;padding:16px 20px;background:#fff5ed;border-left:4px solid #e5996a;border-radius:8px"><strong>${escapar(titulo)}</strong><p style="margin:8px 0 0;line-height:1.6">${escapar(conteudo).replace(/\r?\n/g, '<br>')}</p></div>`);
  };
  bloco(notificacao.decisao === 'rejeitada' ? 'Motivo da não aprovação' : 'Parecer da equipe', notificacao.parecer);
  if (notificacao.decisao === 'ajustes_solicitados') {
    bloco('Correções solicitadas', notificacao.ajustes);
    const aviso = 'Este link é exclusivo, válido por 7 dias e deixa de funcionar após o envio da correção. Não compartilhe o link. Se ele expirar, responda a este e-mail para solicitar um novo.';
    linhas.push('', 'Corrigir minha questão:', link, '', aviso);
    blocos.push(`<p align="center" style="margin:24px 0;text-align:center"><a href="${escapar(link)}" style="display:inline-block;padding:12px 20px;background:#e5996a;color:#24170f;text-decoration:none;border-radius:8px;font-weight:bold">Corrigir minha questão</a></p><p style="font-size:13px;color:#655b55;line-height:1.6">${aviso}</p><p style="font-size:12px;word-break:break-all">Se o botão não abrir, use este link:<br><a href="${escapar(link)}">${escapar(link)}</a></p>`);
  }
  linhas.push('', copy.final, '', 'Atenciosamente,', 'Equipe SimulaComp');
  const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"); body, table, td, h1, p, a, strong { font-family: 'Poppins', Arial, sans-serif; }</style></head><body style="margin:0;background:#f7f7f7;font-family:'Poppins',Arial,sans-serif;color:#292525"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;border:1px solid #eaded8;border-radius:12px"><tr><td align="center" style="text-align:center;padding:24px;background:#fff0f1;font-size:22px;font-weight:bold"><img src="cid:simulacomp-logo" width="200" alt="SimulaComp" style="display:block;margin:0 auto;width:200px;max-width:100%;height:auto;border:0"></td></tr><tr><td style="padding:24px;line-height:1.6"><h1 style="text-align:center;font-size:21px;margin:0 0 20px">${copy.titulo}</h1><p>Olá, ${escapar(nome)}!</p><p>${copy.descricao}</p>${blocos.join('')}<p>${copy.final}</p><p style="margin-top:28px">Atenciosamente,<br><strong>Equipe SimulaComp</strong></p></td></tr></table></td></tr></table></body></html>`;
  return { subject: `SimulaComp: ${copy.titulo}`, text: linhas.join('\n'), html, attachments: [{ filename: 'simulacomp.png', path: path.join(__dirname, '../assets/email/simulacomp.png'), cid: 'simulacomp-logo', contentType: 'image/png', contentDisposition: 'inline' }] };
}
module.exports = { hashToken, linkCorrecao, mensagem };
