const Sequelize = require('sequelize');
const sequelize = new Sequelize ('banco-de-questoes', 'root', 'admin123', {
    dialect: 'postgres',
    host: 'localhost',
    port: 3306
})

module.exports = sequelize;