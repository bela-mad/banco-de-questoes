const path = require("path");

const UPLOADS_DIR = path.resolve(__dirname, "..", "uploads");
const CAMINHO_UPLOAD_VALIDO = /^uploads\/[A-Za-z0-9][A-Za-z0-9._-]*$/;

function resolverCaminhoImagem(caminho) {
  if (typeof caminho !== "string") return null;

  const normalizado = caminho.replace(/\\/g, "/");
  if (!CAMINHO_UPLOAD_VALIDO.test(normalizado)) return null;

  const resolvido = path.resolve(__dirname, "..", normalizado);
  const prefixo = `${UPLOADS_DIR}${path.sep}`;
  const estaDentro = process.platform === "win32"
    ? resolvido.toLowerCase().startsWith(prefixo.toLowerCase())
    : resolvido.startsWith(prefixo);

  return estaDentro ? resolvido : null;
}

module.exports = { resolverCaminhoImagem, UPLOADS_DIR };
