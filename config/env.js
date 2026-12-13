const dotenv = require('dotenv');

dotenv.config();

const env = {
    PORT: Number(process.env.PORT) || 3000,
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    SALT_ROUNDS: Number(process.env.SALT_ROUNDS) || 12
};

module.exports = env;