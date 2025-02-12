require("dotenv").config();

const {
    POSTGRES_DB,
    POSTGRES_HOST,
    POSTGRES_USER,
    POSTGRES_PASSWORD,

} = process.env
module.exports = {
    dialect: 'postgres',
    host: POSTGRES_HOST || '',
    username: POSTGRES_USER || '',
    password: POSTGRES_PASSWORD || '',
    database: POSTGRES_DB || 'banco-de-questoes-teste',
    define: {
        timestamp: true,
        underscored: false
    }
}