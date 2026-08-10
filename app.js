require("dotenv").config();
const cors = require('cors');
const path = require('path');
const express = require("express");
const helmet = require("helmet");
const { sequelize } = require("./models");
const { iniciarVerificacaoAutomatica } = require('./services/limpezaTemp');

const app = express();
const trustProxy = Number.parseInt(process.env.TRUST_PROXY, 10);
if (Number.isInteger(trustProxy) && trustProxy >= 0) app.set("trust proxy", trustProxy);
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(express.json({ limit: "1mb" }));

const origensPermitidas = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origem) => origem.trim())
  .filter(Boolean);
app.use(cors({
  origin: origensPermitidas.length > 0 ? origensPermitidas : false,
}));
const PORT = process.env.PORT || 3000;

const assuntoRoutes = require('./router/assuntoRouter.js');
const assuntoSubassuntoRoutes = require('./router/assuntoSubassuntoRouter.js');
const conteudoQuestaoRoutes = require('./router/conteudoQuestaoRouter.js');
const conteudoRespostaRoutes = require('./router/conteudoRespostaRouter.js')
const materiaRoutes = require('./router/materiaRouter.js');
const materiaAssuntoRoutes = require('./router/materiaAssuntoRouter.js');
const questaoRoutes = require('./router/questaoRouter.js');
const questaoAssuntoRoutes = require('./router/questaoAssuntoRouter.js');
const questaoRespostaRoutes = require('./router/questaoRespostaRouter.js');
const questaoSubassuntoRoutes = require('./router/questaoSubassuntoRouter.js');
const respostaRoutes = require('./router/respostaRouter.js');
const subassuntoRoutes = require('./router/subassuntoRouter.js');
const geradorRoutes = require('./router/geradorListaRouter.js');
const downloadsRoutes = require('./router/downloadsRouter');

// Para servir as imagens salvas localmente
// Só reativar com autenticação e autorização.
// app.use('/api', require('./router/uploadImagem'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/assuntos', assuntoRoutes);
app.use('/assunto-subassunto', assuntoSubassuntoRoutes);
app.use('/conteudo-questoes', conteudoQuestaoRoutes);
app.use('/conteudo-respostas', conteudoRespostaRoutes);
app.use('/downloads', downloadsRoutes);
app.use('/materias', materiaRoutes);
app.use('/materia-assunto', materiaAssuntoRoutes);
app.use('/questoes', questaoRoutes);
app.use('/questao-assunto', questaoAssuntoRoutes);
app.use('/questao-resposta', questaoRespostaRoutes);
app.use('/questao-subassunto', questaoSubassuntoRoutes);
app.use('/respostas', respostaRoutes);
app.use('/subassuntos', subassuntoRoutes);
app.use('/gera-lista', geradorRoutes);

// Rota de teste
app.get("/", (req, res) => {
  res.send("Banco de Questões API");
});

async function iniciarServidor() {
  await sequelize.authenticate();
  iniciarVerificacaoAutomatica(30 * 60 * 1000);
  return app.listen(PORT, () => {
    console.log(`API disponível na porta ${PORT}`);
  });
}

if (require.main === module) {
  iniciarServidor().catch((error) => {
    console.error("Falha ao iniciar a API:", error.message);
    process.exit(1);
  });
}

module.exports = { app, iniciarServidor };
