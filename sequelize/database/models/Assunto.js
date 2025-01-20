const Sequelize = require('sequelize');
const database = require('./db');

const Categoria = database.define('categoria', {
  id: {
    type: Sequelize.INTEGER,
    autoIncrement: true, 
    allowNull: false,
    primaryKey: true
  }
  // Talvez fosse bom ter um enum com os tipos de categorias, 
  // mas talvez fiquem muitas opções e prejudique a escalabilidade do sistema
})

module.exports = Categoria;