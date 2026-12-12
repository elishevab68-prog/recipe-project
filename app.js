const errorHandler = require('./middlewares/errorHandler');
const express = require('express');
const env = require('./config/env');
const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');
const userRoutes = require('./routes/userRoutes');
const errorMiddleware = require('./middlewares/errorMiddleware');
const logger = require('./middlewares/logger');

const app = express();

app.use(express.json());
app.use('/api/users', userRoutes);
app.use(errorMiddleware);

app.use(express.urlencoded({ extended: true }));

app.use(logger);
app.use('/recipes', recipeRoutes);
app.use('/users', userRoutes);

app.get('/', (req, res) => {
  res.send('Recipe Sharing Platform API is running...');
});

app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
  });
};

startServer().catch((error) => {
  console.error(`Unable to start server: ${error.message}`);
  process.exitCode = 1;
});