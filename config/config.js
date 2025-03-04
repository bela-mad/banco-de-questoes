require("dotenv").config();

const {
    POSTGRES_DB,
    POSTGRES_HOST,
    POSTGRES_USER,
    POSTGRES_PASSWORD
} = process.env;

module.exports = {
    development: {
        dialect: 'postgres',
        host: POSTGRES_HOST || 'localhost',
        username: POSTGRES_USER || 'postgres',
        password: POSTGRES_PASSWORD || 'postgres',
        database: POSTGRES_DB || 'banco-de-questoes-teste',
        define: {
            timestamps: true,
            underscored: false
        }
    },
    test: {
        dialect: 'postgres',
        host: POSTGRES_HOST || 'localhost',
        username: POSTGRES_USER || 'postgres',
        password: POSTGRES_PASSWORD || 'postgres',
        database: 'banco-de-questoes-test',
        define: {
            timestamps: true,
            underscored: false
        }
    },
    production: {
        dialect: 'postgres',
        host: process.env.POSTGRES_HOST || 'localhost',
        username: process.env.POSTGRES_USER || 'postgres',
        password: process.env.POSTGRES_PASSWORD || 'postgres',
        database: process.env.POSTGRES_DB || 'banco-de-questoes-prod',
        define: {
            timestamps: true,
            underscored: false
        }
    }

};
