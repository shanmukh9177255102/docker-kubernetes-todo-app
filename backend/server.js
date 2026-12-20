const { initDb } = require('./db');
const { app } = require('./app');
initDb().then(() => {
  app.listen(5005, () => console.log('API running on port 5005'));
});
