const express = require('express');
const logger = require('./logger');
const writeToDb = require('./db').writeToDb;
const readFromDb = require('./db').readFromDb;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const cors = require('cors');
app.use(cors({ origin: 'http://localhost:3000' }));

app.use((req, res, next) => {
  logger.info(`Incoming request: ${req.method} ${req.url}`);
  next();
});

app.get('/api/todos', async (req, res) => {
  logger.info('Fetching todos');
  try {
    const todos = await readFromDb();
    res.status(200).json(todos);
  } catch (err) {
    logger.error(`Error fetching todos: ${err.message}`);
    res.status(500).send('Internal Server Error');
  }
});

app.post('/api/todos', async (req, res) => {
  const title = req.body.title;
  const newTodo = { title };
  logger.info('adding todos', newTodo);
  const todo = await writeToDb(title);
  res.status(201).json(todo);
});

app.use((err, req, res, next) => {
  logger.error(`Error occurred: ${err.message}`);
  res.status(500).send('Internal Server Error');
});

app.listen(5000, () => {
  logger.info('Server is running on port 5005');
});

module.exports = { app };