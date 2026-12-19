const express = require('express');
const logger = require('./logger');

const app = express();

app.use((req, res, next) => {
  logger.info(`Incoming request: ${req.method} ${req.url}`);
  next();
});

app.get('/api/todos', (req, res) => {
  logger.info('Fetching todos');
  res.json([{ id: 1, title: 'Learn Kubernetes' }]);
});

app.use((err, req, res, next) => {
  logger.error(`Error occurred: ${err.message}`);
  res.status(500).send('Internal Server Error');
});

app.listen(5000, () => {
  logger.info('Server is running on port 5000');
});