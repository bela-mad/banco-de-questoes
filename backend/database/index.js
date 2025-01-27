const Sequelize = require('sequelize');
const configDB = require('../config/db');

const connection = new Sequelize(configDB);

module.exports = connection;