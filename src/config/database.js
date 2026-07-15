/**
 * Database configuration
 */

module.exports = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'inventory_system',
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'password',
};
