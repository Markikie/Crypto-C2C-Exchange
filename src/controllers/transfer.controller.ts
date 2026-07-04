import { Response } from 'express';
import { transferCoin } from '../services/transfer.service';
import { AuthRequest } from '../types/express.types';

export async function transfer(req: AuthRequest, res: Response) {
  try {
    const { currency_id, amount, to_wallet_id, external_address } = req.body;

    await transferCoin({
      fromUserId: req.userId as number,
      currency_id,
      amount,
      to_wallet_id,
      external_address,
    });

    res.json({ message: 'Transfer success' });
  } catch (error: any) {
    console.log(error);
    res.status(400).json({ message: error.message ?? 'Transfer failed' });
  }
}