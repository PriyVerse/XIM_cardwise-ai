const Card = require('../models/Card');

exports.createCard = async (req, res) => {
  try {
    const { bankName, cardName, cashbackPercent, category, maxCap, annualFee } = req.body;

    if (
      !bankName ||
      !cardName ||
      cashbackPercent === undefined ||
      !category ||
      maxCap === undefined ||
      annualFee === undefined
    ) {
      return res.status(400).json({ message: 'All card fields are required' });
    }

    const card = await Card.create({
      userId: req.user.id,
      bankName,
      cardName,
      cashbackPercent,
      category,
      maxCap,
      annualFee,
    });

    return res.status(201).json(card);
  } catch (err) {
    console.error('Create card error', err);
    return res.status(500).json({ message: 'Server error while creating card' });
  }
};

exports.getCards = async (req, res) => {
  try {
    const cards = await Card.find({ userId: req.user.id }).sort({ createdAt: -1 });
    return res.json(cards);
  } catch (err) {
    console.error('Get cards error', err);
    return res.status(500).json({ message: 'Server error while fetching cards' });
  }
};

