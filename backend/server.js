const express = require("express");
const sequelize = require("./config/database");

const app = express();
app.use(express.json()); // Para processar JSON no corpo das requisições

// Inicia o servidor
app.listen(3000, async () => {
  console.log("Servidor rodando na porta 3306");
  await sequelize.authenticate();
  console.log("Banco de dados conectado!");
});
