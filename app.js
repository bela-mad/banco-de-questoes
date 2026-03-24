require("dotenv").config();
const cors = require('cors');
const path = require('path');
const express = require("express");
const helmet = require("helmet");
const { sequelize } = require("./models");
const { iniciarVerificacaoAutomatica } = require('./services/limpezaTemp');

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cors({ origin: "*" }));
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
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
const uploadRoutes = require('./router/uploadImagem');

// Para servir as imagens salvas localmente
app.use('/api', uploadRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/assuntos', assuntoRoutes);
app.use('/assunto-subassunto', assuntoSubassuntoRoutes);
app.use('/conteudo-questoes', conteudoQuestaoRoutes);
app.use('/conteudo-respostas', conteudoRespostaRoutes);
app.use('/downloads', express.static(path.join(__dirname, 'temp')));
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

// Sincronização do banco e inicialização do servidor
sequelize.sync().then(() => {
  
  // Inicia verificação automática de limpeza de arquivos temporários
  // Mitiga CWE-770: Allocation of Resources Without Limits or Throttling
  iniciarVerificacaoAutomatica(30 * 60 * 1000); // 30 minutos
  
  app.listen(PORT, () => {
  });
});
