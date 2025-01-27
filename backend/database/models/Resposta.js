const Sequelize = require('sequelize');
const database = require('../index');

const Resposta = database.define('resposta', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  conteudo: {
    type: Sequelize.STRING,
    allowNull: false
  },
  tipo_resposta: {
    type: Sequelize.ENUM('discursiva', 'objetiva', 'multipla_escolha', 'v_ou_f'),
    allowNull: false
  }
});

Resposta.belongsTo(require("./Questao"), { foreignKey: "questaoId" });

module.exports = Resposta;