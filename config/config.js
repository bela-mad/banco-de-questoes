require("dotenv").config();

const base = {
    dialect: "mariadb",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3307,
    username: process.env.DB_USER || "banco_app",
    password: process.env.DB_PASSWORD,
    pool: {
        max: Number(process.env.DB_POOL_MAX) || 10,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    define: {
        timestamps: true,
        underscored: false
    }
};

module.exports = {
    development: {
        ...base,
        database: process.env.DB_NAME || "banco_de_questoes"
    },
    test: {
        ...base,
        database: process.env.DB_TEST_NAME || "banco_de_questoes_teste"
    },
    production: {
        ...base,
        database: process.env.DB_NAME,
        dialectOptions: process.env.DB_SSL === "true"
            ? { ssl: { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== "false" } }
            : {}
    }
};
