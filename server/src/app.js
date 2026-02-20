const express = require('express');
const cors = require('cors');
const todosRoutes = require('./routes/todos.routes');
const { loggerMiddleware } = require('./middlewares/logger.middleware');
const { notFoundHandler, errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(loggerMiddleware);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/todos', todosRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
