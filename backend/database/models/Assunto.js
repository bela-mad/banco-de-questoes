const Sequelize = require('sequelize');
const database = require('../index');

const Assunto = database.define('assunto', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true
  },
  nome: {
    type: Sequelize.STRING,
    allowNull: false
  },
  parentId: {
    type: Sequelize.INTEGER,
    allowNull: true,
    references: {
      model: "assunto",
      key: "id"
    },
    onUpdate: "CASCADE",
    onDelete: "CASCADE"
  }
});

Assunto.hasMany(Assunto, { as: "Sub_assuntos", foreignKey: "parentId" });
Assunto.belongsTo(Assunto, { as: "Pai", foreignKey: "parentId" });

module.exports = Assunto;