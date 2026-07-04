import { Response } from 'express';
import { createOrder, getOpenOrders } from '../services/order.service';
import { AuthRequest } from '../types/express.types';

export async function createOrderHandler(req: AuthRequest, res: Response) {
  try {
    const { side, crypto_currency_id, fiat_currency_id, amount, price } = req.body;

    const order = await createOrder({
      user_id: req.userId as number,
      side,
      crypto_currency_id,
      fiat_currency_id,
      amount,
      price,
    });

    res.status(201).json(order);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Failed to create order' });
  }
}

export async function listOrders(req: AuthRequest, res: Response) {
  try {
    const orders = await getOpenOrders();
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Get orders failed' });
  }
}