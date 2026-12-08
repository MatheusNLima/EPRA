const { Pool } = require('pg');

// Em produção (Render + Neon) usamos a DATABASE_URL, e o Neon exige SSL.
// Em desenvolvimento local, usamos as variáveis DB_* do arquivo .env.
const pool = process.env.DATABASE_URL
    ? new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false },
    })
    : new Pool({
        user: process.env.DB_USER || 'postgres',
        host: process.env.DB_HOST || 'localhost',
        database: process.env.DB_DATABASE || 'epra_db',
        password: process.env.DB_PASSWORD,
        port: process.env.DB_PORT || 5432,
    });

pool.on('connect', () => {
    console.log('Conexão com o banco de dados estabelecida com sucesso!');
});

module.exports = {
    query: (text, params) => pool.query(text, params),
};
