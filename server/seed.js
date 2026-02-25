require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Card = require('./models/Card');
const Transaction = require('./models/Transaction');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cardwise-ai';

const calculateSavingsForCard = (card, amount) => {
  const raw = (amount * card.cashbackPercent) / 100;
  return Math.min(raw, card.maxCap);
};

async function run() {
  try {
    await mongoose.connect(MONGO_URI, { autoIndex: true });
    console.log('Connected to MongoDB, seeding data...');

    // Clean existing data for a fresh demo environment
    await Promise.all([
      User.deleteMany({}),
      Card.deleteMany({}),
      Transaction.deleteMany({}),
    ]);

    // Users
    const passwordHash = await bcrypt.hash('password123', 10);

    const users = await User.create([
      { name: 'Alice Johnson', email: 'alice@example.com', password: passwordHash },
      { name: 'Bob Singh', email: 'bob@example.com', password: passwordHash },
      { name: 'Charlie Kim', email: 'charlie@example.com', password: passwordHash },
      { name: 'Rahul Verma', email: 'rahul.verma@example.com', password: passwordHash },
      { name: 'Sneha Iyer', email: 'sneha.iyer@example.com', password: passwordHash },
      { name: 'Arjun Mehta', email: 'arjun.mehta@example.com', password: passwordHash },
    ]);

    const [alice, bob, charlie, rahul, sneha, arjun] = users;

    // Cards across users / categories
    const cards = await Card.create([
      {
        userId: alice._id,
        bankName: 'Nova Bank',
        cardName: 'Nova Groceries Plus',
        cashbackPercent: 5,
        category: 'groceries',
        maxCap: 20,
        annualFee: 0,
      },
      {
        userId: alice._id,
        bankName: 'Skyline',
        cardName: 'Skyline Travel Max',
        cashbackPercent: 3,
        category: 'travel',
        maxCap: 50,
        annualFee: 99,
      },
      {
        userId: bob._id,
        bankName: 'Metro Bank',
        cardName: 'Metro Everyday',
        cashbackPercent: 2,
        category: 'general',
        maxCap: 15,
        annualFee: 0,
      },
      {
        userId: bob._id,
        bankName: 'Urban',
        cardName: 'Urban Dining Pro',
        cashbackPercent: 4,
        category: 'dining',
        maxCap: 25,
        annualFee: 49,
      },
      {
        userId: charlie._id,
        bankName: 'Globe Bank',
        cardName: 'Globe Online Shopper',
        cashbackPercent: 5,
        category: 'online',
        maxCap: 30,
        annualFee: 39,
      },
      // Rahul
      {
        userId: rahul._id,
        bankName: 'HDFC Bank',
        cardName: 'HDFC Millennia Online',
        cashbackPercent: 5,
        category: 'online shopping',
        maxCap: 30,
        annualFee: 499,
      },
      {
        userId: rahul._id,
        bankName: 'ICICI Bank',
        cardName: 'ICICI Smart Travel',
        cashbackPercent: 3,
        category: 'travel',
        maxCap: 60,
        annualFee: 999,
      },
      // Sneha
      {
        userId: sneha._id,
        bankName: 'Axis Bank',
        cardName: 'Axis Neo Groceries',
        cashbackPercent: 4,
        category: 'groceries',
        maxCap: 25,
        annualFee: 0,
      },
      {
        userId: sneha._id,
        bankName: 'Kotak Mahindra Bank',
        cardName: 'Kotak DineMore',
        cashbackPercent: 5,
        category: 'dining',
        maxCap: 20,
        annualFee: 499,
      },
      // Arjun
      {
        userId: arjun._id,
        bankName: 'SBI',
        cardName: 'SBI Fuel Saver',
        cashbackPercent: 3,
        category: 'fuel',
        maxCap: 15,
        annualFee: 499,
      },
      {
        userId: arjun._id,
        bankName: 'IDFC FIRST Bank',
        cardName: 'IDFC Utility Plus',
        cashbackPercent: 2,
        category: 'bills & utilities',
        maxCap: 20,
        annualFee: 0,
      },
    ]);

    const [
      aliceGrocery,
      aliceTravel,
      bobGeneral,
      bobDining,
      charlieOnline,
      rahulHdfc,
      rahulIcici,
      snehaAxis,
      snehaKotak,
      arjunSbi,
      arjunIdfc,
    ] = cards;

    // Transactions with simple savings logic
    const sampleTxns = [
      {
        user: alice,
        card: aliceGrocery,
        amount: 120,
        category: 'groceries',
      },
      {
        user: alice,
        card: aliceTravel,
        amount: 300,
        category: 'travel',
      },
      {
        user: bob,
        card: bobGeneral,
        amount: 80,
        category: 'general',
      },
      {
        user: bob,
        card: bobDining,
        amount: 150,
        category: 'dining',
      },
      {
        user: charlie,
        card: charlieOnline,
        amount: 200,
        category: 'online',
      },
      // Rahul
      {
        user: rahul,
        card: rahulHdfc,
        amount: 250,
        category: 'online shopping',
      },
      {
        user: rahul,
        card: rahulIcici,
        amount: 800,
        category: 'travel',
      },
      // Sneha
      {
        user: sneha,
        card: snehaAxis,
        amount: 180,
        category: 'groceries',
      },
      {
        user: sneha,
        card: snehaKotak,
        amount: 120,
        category: 'dining',
      },
      // Arjun
      {
        user: arjun,
        card: arjunSbi,
        amount: 90,
        category: 'fuel',
      },
      {
        user: arjun,
        card: arjunIdfc,
        amount: 400,
        category: 'bills & utilities',
      },
    ];

    const txDocs = sampleTxns.map((t) => {
      const savingsGenerated = calculateSavingsForCard(t.card, t.amount);
      return {
        userId: t.user._id,
        amount: t.amount,
        category: t.category,
        cardUsed: t.card._id,
        savingsGenerated,
        date: new Date(),
      };
    });

    await Transaction.create(txDocs);

    console.log('Seed complete.');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

run();

