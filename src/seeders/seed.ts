import 'dotenv/config';
import bcrypt from 'bcrypt';
import { prisma } from '../config/prisma';

async function main() {
  console.log('Start seeding...');

  await prisma.transaction.deleteMany();
  await prisma.trade.deleteMany();
  await prisma.order.deleteMany();
  await prisma.walletBalance.deleteMany();
  await prisma.wallet.deleteMany();
  await prisma.currency.deleteMany();
  await prisma.user.deleteMany();

  const btc = await prisma.currency.create({ data: { symbol: 'BTC', name: 'Bitcoin', type: 'CRYPTO' } });
  const eth = await prisma.currency.create({ data: { symbol: 'ETH', name: 'Ethereum', type: 'CRYPTO' } });
  await prisma.currency.create({ data: { symbol: 'XRP', name: 'Ripple', type: 'CRYPTO' } });
  await prisma.currency.create({ data: { symbol: 'DOGE', name: 'Dogecoin', type: 'CRYPTO' } });
  const thb = await prisma.currency.create({ data: { symbol: 'THB', name: 'Thai Baht', type: 'FIAT' } });
  await prisma.currency.create({ data: { symbol: 'USD', name: 'US Dollar', type: 'FIAT' } });

  const hashedPassword = await bcrypt.hash('password123', 10);

  const alice = await prisma.user.create({
    data: { full_name: 'Alice', email: 'alice@test.com', password: hashedPassword },
  });
  const aliceWallet = await prisma.wallet.create({ data: { user_id: alice.id } });
  await prisma.walletBalance.create({
    data: { wallet_id: aliceWallet.id, currency_id: thb.id, balance: 1000000, locked_balance: 0 },
  });
  await prisma.walletBalance.create({
    data: { wallet_id: aliceWallet.id, currency_id: btc.id, balance: 2, locked_balance: 0 },
  });

  const bob = await prisma.user.create({
    data: { full_name: 'Bob', email: 'bob@test.com', password: hashedPassword },
  });
  const bobWallet = await prisma.wallet.create({ data: { user_id: bob.id } });
  await prisma.walletBalance.create({
    data: { wallet_id: bobWallet.id, currency_id: thb.id, balance: 500000, locked_balance: 0 },
  });
  await prisma.walletBalance.create({
    data: { wallet_id: bobWallet.id, currency_id: btc.id, balance: 1, locked_balance: 0 },
  });
  await prisma.walletBalance.create({
    data: { wallet_id: bobWallet.id, currency_id: eth.id, balance: 5, locked_balance: 0 },
  });

  await prisma.order.create({
    data: {
      user_id: bob.id,
      side: 'SELL',
      crypto_currency_id: btc.id,
      fiat_currency_id: thb.id,
      amount: 1,
      remaining_amount: 1,
      price: 2500000,
      status: 'OPEN',
    },
  });

  console.log('Seed completed!');
  console.log('Test accounts: alice@test.com / bob@test.com, password: password123');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });