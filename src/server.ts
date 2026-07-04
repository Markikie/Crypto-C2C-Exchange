import 'dotenv/config';
import express from 'express';
import { env } from './config/env';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(env.port, () => {
  console.log(`Server is running on port ${env.port}`);
});