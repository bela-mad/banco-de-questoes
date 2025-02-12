require("dotenv").config();
const express = require("express");
const { sequelize } = require("./models");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Rota de exemplo
app.get("/", (req, res) => {
  res.send("Banco de Questões API");
});

// Sincronize o banco e inicie o servidor
sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
});
