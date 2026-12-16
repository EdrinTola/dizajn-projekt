require('dotenv').config({ quiet: true });

const { PORT = 3000, DB_HOST = 'localhost', DB_USER = 'root', DB_PASSWORD = '', DB_NAME = 'fitplus', JWT_SECRET } = process.env;
if (!JWT_SECRET) throw new Error('Mungon JWT_SECRET: kopjoje .env.example ne .env');

module.exports = {
  port: Number(PORT),
  jwtSecret: JWT_SECRET,
  db: { host: DB_HOST, user: DB_USER, password: DB_PASSWORD, database: DB_NAME, dateStrings: true },
};
