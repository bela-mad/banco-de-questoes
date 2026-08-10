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
        host: process.env.POSTGRES_HOST,
        username: process.env.POSTGRES_USER,
        password: process.env.POSTGRES_PASSWORD,
        database: process.env.POSTGRES_DB,
        dialectOptions: process.env.POSTGRES_SSL === 'true'
            ? { ssl: { require: true, rejectUnauthorized: process.env.POSTGRES_SSL_REJECT_UNAUTHORIZED !== 'false' } }
            : {},
        pool: {
            max: Number(process.env.POSTGRES_POOL_MAX) || 10,
            min: 0,
            acquire: 30000,
            idle: 10000
        },
        define: {
            timestamps: true,
            underscored: false
        }
    }

};
