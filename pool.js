const { Pool } = require("pg");

// Automatically configure setup options based on what exists in your env file
const poolOptions = process.env.DATABASE_URL
  ? {
      // Setup for Neon Cloud Database
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false,
      },
    }
  : {
      // Setup for Localhost Machine Database
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: parseInt(process.env.DB_PORT || "5432"),
      // Local development usually does not require SSL parameters
    };

const pool = new Pool(poolOptions);

module.exports = pool;
