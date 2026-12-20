const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'tododb',
    password: process.env.DB_PASSWORD || 'supersecretpassword',
    port: process.env.DB_PORT || 5432,
  });
  
  const initDb = async () => {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS todos (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255) NOT NULL,
          status VARCHAR(50) DEFAULT 'pending'
        )
      `);
      console.log('Database initialized');
    } catch (err) {
      console.error('Error initializing database:', err.message);
      throw err;
    }
  };

  const writeToDb = async (title) => {
    try {
      const result = await pool.query('INSERT INTO todos (title) VALUES ($1) RETURNING *', [title]);
      return result.rows[0];
    } catch (err) {
      console.error('Error writing to database:', err.message);
      throw err;
    }
  };

  const readFromDb = async () => {
    try {
      const result = await pool.query('SELECT * FROM todos');
      return result.rows;
    } catch (err) {
      console.error('Error reading from database:', err.message);
      throw err;
    }
  }

module.exports = {initDb, writeToDb, readFromDb};