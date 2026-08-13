const path = require("path");

const IMAGENS_DIR = path.resolve(__dirname, "..", "public", "imagens", "questoes");
const CAMINHO_IMAGEM_VALIDO = /^imagens\/questoes\/[A-Za-z0-9][A-Za-z0-9._-]*$/;

function resolverCaminhoImagem(caminho) {
  if (typeof caminho !== "string") return null;

  const normalizado = caminho.replace(/\\/g, "/");
  if (!CAMINHO_IMAGEM_VALIDO.test(normalizado)) return null;

  const resolvido = path.resolve(__dirname, "..", "public", normalizado);
  const prefixo = `${IMAGENS_DIR}${path.sep}`;
  const estaDentro = process.platform === "win32"
    ? resolvido.toLowerCase().startsWith(prefixo.toLowerCase())
    : resolvido.startsWith(prefixo);

  return estaDentro ? resolvido : null;
}

module.exports = { CAMINHO_IMAGEM_VALIDO, IMAGENS_DIR, resolverCaminhoImagem };
