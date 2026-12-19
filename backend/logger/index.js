const { createLogger, format, transports } = require('winston');

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info', // Set log level via environment variable
  format: format.combine(
    format.timestamp(),
    format.json() // Log in JSON format for better integration with log collectors
  ),
  transports: [
    new transports.Console(), // Log to console (stdout)
  ]
});

module.exports = logger;