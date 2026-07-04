import { prisma } from '../config/prisma';

interface TransferInput {
  fromUserId: number;
  currency_id: number;
  amount: number;
  to_wallet_id?: number;
  external_address?: string;
}

export async function transferCoin(data: TransferInput) {
  const myWallet = await prisma.wallet.findFirst({
    where: { user_id: data.fromUserId },
  });

  if (!myWallet) {
    throw new Error('Wallet not found');
  }

  const myBalance = await prisma.walletBalance.findFirst({
    where: { wallet_id: myWallet.id, currency_id: data.currency_id },
  });

  if (!myBalance || Number(myBalance.balance) < Number(data.amount)) {
    throw new Error('Balance not enough');
  }

  const balanceBefore = Number(myBalance.balance);
  const balanceAfter = balanceBefore - Number(data.amount);

  await prisma.walletBalance.update({
    where: { id: myBalance.id },
    data: { balance: balanceAfter },
  });

  await prisma.transaction.create({
    data: {
      wallet_id: myWallet.id,
      currency_id: data.currency_id,
      type: data.to_wallet_id ? 'TRANSFER_OUT' : 'WITHDRAW',
      amount: data.amount,
      balance_before: balanceBefore,
      balance_after: balanceAfter,
      external_address: data.external_address ?? null,
      status: 'COMPLETED',
    },
  });

  if (data.to_wallet_id) {
    let toBalance = await prisma.walletBalance.findFirst({
      where: { wallet_id: data.to_wallet_id, currency_id: data.currency_id },
    });

    if (!toBalance) {
      toBalance = await prisma.walletBalance.create({
        data: { wallet_id: data.to_wallet_id, currency_id: data.currency_id, balance: 0, locked_balance: 0 },
      });
    }

    const toBalanceBefore = Number(toBalance.balance);
    const toBalanceAfter = toBalanceBefore + Number(data.amount);

    await prisma.walletBalance.update({
      where: { id: toBalance.id },
      data: { balance: toBalanceAfter },
    });

    await prisma.transaction.create({
      data: {
        wallet_id: data.to_wallet_id,
        currency_id: data.currency_id,
        type: 'TRANSFER_IN',
        amount: data.amount,
        balance_before: toBalanceBefore,
        balance_after: toBalanceAfter,
        status: 'COMPLETED',
      },
    });
  }
}