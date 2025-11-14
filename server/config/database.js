// const {Pool} = require('pg');
// require('dotenv').config();

// const pool = new Pool({

//      host: process.env.DB_HOST,
//   port: process.env.DB_PORT,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

// pool.on('connect', () =>{
//         console.log('Postgres is connected successfully');
 
// });

// pool.on('error', (err) => {
//   console.error('❌ Unexpected error on idle client', err);
//   process.exit(-1);
// });
const { Pool } = require('pg');
require('dotenv').config();

// Using connection string (cleaner approach)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Alternative: Using individual parameters
// const pool = new Pool({
//   host: 'localhost',
//   port: 5432,
//   user: 'postgres',
//   password: 'your_password',
//   database: 'task_manager',
// });

pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Unexpected error on idle client', err);
  process.exit(-1);
});

module.exports = pool;