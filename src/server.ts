import 'dotenv/config';
import express from 'express';
import { env } from './config/env';
import authRoutes from './routes/auth.routes';
import orderRoutes from './routes/order.routes';
import transferRoutes from './routes/transfer.routes';

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/transfers', transferRoutes);

app.listen(env.port, () => {
  console.log(`Server is running on port ${env.port}`);
});