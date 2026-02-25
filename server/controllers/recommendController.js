const Card = require('../models/Card');
const Transaction = require('../models/Transaction');

// savings = min(amount * cashbackPercent / 100, maxCap)
function calculateSavingsForCard(card, amount) {
  const raw = (amount * card.cashbackPercent) / 100;
  return Math.min(raw, card.maxCap);
}

exports.recommendCard = async (req, res) => {
  try {
    const { amount, category } = req.body;

    if (amount === undefined || !category) {
      return res.status(400).json({ message: 'Amount and category are required' });
    }

    const cards = await Card.find({
      userId: req.user.id,
      category,
    });

    if (!cards.length) {
      return res.status(404).json({ message: 'No cards found for this category' });
    }

    const comparison = cards.map((card) => {
      const savings = calculateSavingsForCard(card, amount);
      return {
        cardId: card._id,
        bankName: card.bankName,
        cardName: card.cardName,
        cashbackPercent: card.cashbackPercent,
        maxCap: card.maxCap,
        category: card.category,
        annualFee: card.annualFee,
        savings,
      };
    });

    comparison.sort((a, b) => b.savings - a.savings);

    const best = comparison[0];

    const explanation = `Based on a ${category} transaction of ${amount}, the best card is ${best.cardName} (${best.bankName}) with expected savings of ${best.savings.toFixed(
      2
    )}.`;

    // Persist the chosen recommendation as a Transaction
    await Transaction.create({
      userId: req.user.id,
      amount,
      category,
      cardUsed: best.cardId,
      savingsGenerated: best.savings,
      date: new Date(),
    });

    return res.json({
      bestCard: best,
      expectedSavings: best.savings,
      comparison,
      explanation,
    });
  } catch (err) {
    console.error('Recommend card error', err);
    return res.status(500).json({ message: 'Server error while recommending card' });
  }
};

