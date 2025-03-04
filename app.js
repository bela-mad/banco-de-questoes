require("dotenv").config();
const cors = require('cors');
const express = require("express");
const { sequelize } = require("./models");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const questaoRoutes = require('./router/questaoRouter.js');
app.use('/questoes', questaoRoutes); 

// Rota de exemplo
app.get("/", (req, res) => {
  res.send("Banco de Questões API");
});

// Sincronize o banco e inicie o servidor
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`\nServidor rodando em http://localhost:${PORT}`);
  });
});
