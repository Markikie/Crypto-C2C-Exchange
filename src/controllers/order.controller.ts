import { Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../types/express.types';

export async function createOrder(req: AuthRequest, res: Response) {
    try {
        const { side, crypto_currency_id, fiat_currency_id, amount, price } = req.body;

        const order = await prisma.order.create({
            data: {
                user_id: req.userId as number,
                side,
                crypto_currency_id,
                fiat_currency_id,
                amount,
                remaining_amount: amount,
                price,
            }
        });

        res.status(201).json(order);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Failed to create order' });
    }
}

export async function listOrders(req: AuthRequest, res: Response) {
    try {
      const orders = await prisma.order.findMany({
        where: { status: 'OPEN' },
        include: {
          user: true,
          cryptoCurrency: true,
          fiatCurrency: true,
        },
        orderBy: { created_at: 'desc' },
      });
      res.json(orders);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: 'Get orders failed' });
    }
  }