const { app, initDb } = require('./app');
initDb().then(() => {
  app.listen(5000, () => console.log('API running on port 5000'));
});
