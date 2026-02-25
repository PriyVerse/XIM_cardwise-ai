// Simple JS utilities for lightweight "ML-like" insights

// Average savings for a single category
function calculateAverageSavings(transactions, category) {
  const filtered = transactions.filter((t) => t.category === category);
  if (filtered.length === 0) return 0;
  const total = filtered.reduce(
    (sum, t) => sum + (t.savingsGenerated || 0),
    0
  );
  return total / filtered.length;
}

// Predict yearly savings from historical savings
function predictYearlySavings(transactions) {
  const total = transactions.reduce(
    (sum, t) => sum + (t.savingsGenerated || 0),
    0
  );
  return total * 12;
}

function suggestMostValuableCard(cards, transactions) {
  if (!cards.length) return null;

  const savingsByCard = {};
  transactions.forEach((tx) => {
    const cardId = tx.cardUsed?.toString();
    if (!cardId) return;
    if (!savingsByCard[cardId]) savingsByCard[cardId] = 0;
    savingsByCard[cardId] += tx.savingsGenerated || 0;
  });

  let bestCard = null;
  let bestSavings = -1;

  cards.forEach((card) => {
    const cardId = card._id.toString();
    const totalSavings = savingsByCard[cardId] || 0;

    if (totalSavings > bestSavings) {
      bestSavings = totalSavings;
      bestCard = card;
    }
  });

  // If no historical savings, fall back to highest cashbackPercent
  if (!bestCard) {
    bestCard = cards.reduce((prev, curr) =>
      curr.cashbackPercent > prev.cashbackPercent ? curr : prev
    );
  }

  return bestCard;
}

module.exports = {
  calculateAverageSavings,
  predictYearlySavings,
  suggestMostValuableCard,
};

