const Card = require('../models/Card');
const Transaction = require('../models/Transaction');
const {
  calculateAverageSavings,
  predictYearlySavings,
  suggestMostValuableCard,
} = require('../utils/ml');

exports.getStats = async (req, res) => {
  try {
    const [transactions, cards] = await Promise.all([
      Transaction.find({ userId: req.user.id }).sort({ date: -1 }),
      Card.find({ userId: req.user.id }),
    ]);

    // Build per-category averages using the simple helper
    const categories = Array.from(
      new Set(
        transactions.map((tx) => tx.category || 'uncategorized')
      )
    );

    const averageSavingsPerCategory = {};
    categories.forEach((category) => {
      averageSavingsPerCategory[category] = calculateAverageSavings(
        transactions,
        category
      );
    });

    const predictedYearlySavings = predictYearlySavings(transactions);
    const suggestedCard = suggestMostValuableCard(cards, transactions);

    const totalSavings = transactions.reduce(
      (sum, tx) => sum + (tx.savingsGenerated || 0),
      0
    );

    return res.json({
      averageSavingsPerCategory,
      predictedYearlySavings,
      suggestedCard,
      totalSavings,
      transactionsCount: transactions.length,
    });
  } catch (err) {
    console.error('Get stats error', err);
    return res.status(500).json({ message: 'Server error while fetching stats' });
  }
};

