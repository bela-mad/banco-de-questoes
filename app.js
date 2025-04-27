require("dotenv").config();
const cors = require('cors');
const express = require("express");
const { sequelize } = require("./models");

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));
const PORT = process.env.PORT || 3000;

const arquivoRoutes = require('./router/arquivoRouter.js');
const assuntoRoutes = require('./router/assuntoRouter.js');
const assuntoSubassuntoRoutes = require('./router/assuntoSubassuntoRouter.js');
const conteudoQuestaoRoutes = require('./router/conteudoQuestaoRouter.js');
const conteudoRespostaRoutes = require('./router/conteudoRespostaRouter.js')
const materiaRoutes = require('./router/materiaRouter.js');
const materiaAssuntoRoutes = require('./router/materiaAssuntoRouter.js');
const questaoRoutes = require('./router/questaoRouter.js');
const questaoArquivoRoutes = require('./router/questaoArquivoRouter.js');
const questaoAssuntoRoutes = require('./router/questaoAssuntoRouter.js');
const questaoRespostaRoutes = require('./router/questaoRespostaRouter.js');
const questaoSubassuntoRoutes = require('./router/questaoSubassuntoRouter.js');
const respostaRoutes = require('./router/respostaRouter.js');
const subassuntoRoutes = require('./router/subassuntoRouter.js');
const geradorRoutes = require('./router/geradorListaRouter.js');

app.use('/arquivos', arquivoRoutes);
app.use('/assuntos', assuntoRoutes);
app.use('/assunto-subassunto', assuntoSubassuntoRoutes);
app.use('/conteudo-questoes', conteudoQuestaoRoutes);
app.use('/conteudo-respostas', conteudoRespostaRoutes);
app.use('/materias', materiaRoutes);
app.use('/materia-assunto', materiaAssuntoRoutes);
app.use('/questoes', questaoRoutes);
app.use('/questao-arquivo', questaoArquivoRoutes);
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
  app.listen(PORT, () => {
    console.log(`\nServidor rodando em http://localhost:${PORT}`);
  });
});
