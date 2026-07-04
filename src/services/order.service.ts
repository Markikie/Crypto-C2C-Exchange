import { prisma } from '../config/prisma';

interface CreateOrderInput {
  user_id: number;
  side: string;
  crypto_currency_id: number;
  fiat_currency_id: number;
  amount: number;
  price: number;
}

export async function createOrder(data: CreateOrderInput) {
  const order = await prisma.order.create({
    data: {
      user_id: data.user_id,
      side: data.side,
      crypto_currency_id: data.crypto_currency_id,
      fiat_currency_id: data.fiat_currency_id,
      amount: data.amount,
      remaining_amount: data.amount,
      price: data.price,
    },
  });

  return order;
}

export async function getOpenOrders() {
  const orders = await prisma.order.findMany({
    where: { status: 'OPEN' },
    include: {
      user: true,
      cryptoCurrency: true,
      fiatCurrency: true,
    },
    orderBy: { created_at: 'desc' },
  });

  return orders;
}