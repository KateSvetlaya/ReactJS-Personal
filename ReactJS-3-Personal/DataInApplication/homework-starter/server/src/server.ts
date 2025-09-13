import express, { json } from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import { usersRouter, notesRouter, authRouter } from './routes';

import { sleep } from './sleep.js';

const server = express();

const allowedOrigin = 'http://localhost:5173';  // Замените на адрес вашего фронтенда

server.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

server.use(json());
server.use(cookieParser());
server.use(sleep([400, 1500]));

server.listen(4000, () => {
  console.log('Server started on port 4000');
});

server.use('/users', usersRouter);
server.use('/notes', notesRouter);
server.use('/', authRouter);