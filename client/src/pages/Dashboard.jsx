import React, { useEffect, useState } from 'react';
import api from '../api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from 'recharts';

const Dashboard = ({ user }) => {
  const [cards, setCards] = useState([]);
  const [cardForm, setCardForm] = useState({
    bankName: '',
    cardName: '',
    cashbackPercent: '',
    category: '',
    maxCap: '',
    annualFee: '',
  });
  const [eventForm, setEventForm] = useState({
    merchant: '',
    category: '',
    amount: '',
  });
  const [savingResult, setSavingResult] = useState(null);
  const [comparisonData, setComparisonData] = useState([]);
  const [loadingCards, setLoadingCards] = useState(false);
  const [submittingCard, setSubmittingCard] = useState(false);
  const [submittingEvent, setSubmittingEvent] = useState(false);
  const [error, setError] = useState('');

  const loadCards = async () => {
    setLoadingCards(true);
    try {
      const res = await api.get('/cards');
      setCards(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load cards.');
    } finally {
      setLoadingCards(false);
    }
  };

  useEffect(() => {
    loadCards();
  }, []);

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEventChange = (e) => {
    const { name, value } = e.target;
    setEventForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddCard = async (e) => {
    e.preventDefault();
    setError('');
    setSubmittingCard(true);
    try {
      const payload = {
        ...cardForm,
        cashbackPercent: Number(cardForm.cashbackPercent),
        maxCap: Number(cardForm.maxCap),
        annualFee: Number(cardForm.annualFee),
      };
      await api.post('/cards', payload);
      setCardForm({
        bankName: '',
        cardName: '',
        cashbackPercent: '',
        category: '',
        maxCap: '',
        annualFee: '',
      });
      loadCards();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add card.');
    } finally {
      setSubmittingCard(false);
    }
  };

  const handleRecommend = async (e) => {
    e.preventDefault();
    setError('');
    setSubmittingEvent(true);
    try {
      const payload = {
        amount: Number(eventForm.amount),
        category: eventForm.category,
      };
      const res = await api.post('/recommend', payload);
      setSavingResult(res.data);
      setComparisonData(
        (res.data.comparison || []).map((row) => ({
          name: row.cardName,
          savings: row.savings,
        }))
      );
    } catch (err) {
      setSavingResult(null);
      setComparisonData([]);
      setError(err.response?.data?.message || 'Unable to get recommendation.');
    } finally {
      setSubmittingEvent(false);
    }
  };

  return (
    <div className="cw-shell py-6 space-y-6">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            Hi {user?.name || 'there'},
          </h1>
          <p className="text-sm text-slate-400">
            Add your cards, log a purchase event, and we&apos;ll suggest the best card.
          </p>
        </div>
      </div>

      {error && (
        <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/40 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-5 items-start">
        {/* Add Card Form */}
        <div className="cw-card-soft p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-slate-100">Add card</h2>
            {loadingCards && (
              <span className="text-xs text-slate-500">Refreshing...</span>
            )}
          </div>
          <form className="space-y-3" onSubmit={handleAddCard}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs mb-1 text-slate-300">Bank</label>
                <input
                  name="bankName"
                  value={cardForm.bankName}
                  onChange={handleCardChange}
                  list="bank-options"
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Card name
                </label>
                <input
                  name="cardName"
                  value={cardForm.cardName}
                  onChange={handleCardChange}
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Category
                </label>
                <input
                  name="category"
                  value={cardForm.category}
                  onChange={handleCardChange}
                  placeholder="groceries, travel..."
                  list="category-options"
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Cashback %
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  name="cashbackPercent"
                  value={cardForm.cashbackPercent}
                  onChange={handleCardChange}
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">Max cap</label>
                <input
                  type="number"
                  min="0"
                  name="maxCap"
                  value={cardForm.maxCap}
                  onChange={handleCardChange}
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 items-end">
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Annual fee
                </label>
                <input
                  type="number"
                  min="0"
                  name="annualFee"
                  value={cardForm.annualFee}
                  onChange={handleCardChange}
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
              <div className="col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={submittingCard}
                  className="px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:from-indigo-400 hover:to-fuchsia-400 disabled:opacity-60 disabled:cursor-not-allowed text-xs font-medium shadow-md shadow-indigo-500/30"
                >
                  {submittingCard ? 'Adding…' : 'Add card'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Event Input Form */}
        <div className="cw-card-soft p-4 space-y-3">
          <h2 className="text-sm font-medium text-slate-100">
            Event input – where are you paying?
          </h2>
          <form className="space-y-3" onSubmit={handleRecommend}>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Merchant
                </label>
                <input
                  name="merchant"
                  value={eventForm.merchant}
                  onChange={handleEventChange}
                  placeholder="Amazon, Uber..."
                  list="merchant-options"
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">
                  Category
                </label>
                <input
                  name="category"
                  value={eventForm.category}
                  onChange={handleEventChange}
                  placeholder="groceries, travel..."
                  list="category-options"
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-xs mb-1 text-slate-300">Amount</label>
                <input
                  type="number"
                  min="0"
                  name="amount"
                  value={eventForm.amount}
                  onChange={handleEventChange}
                  placeholder="0.00"
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submittingEvent}
                className="px-4 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed text-xs font-medium shadow-md shadow-emerald-500/30"
              >
                {submittingEvent ? 'Thinking…' : 'Recommend card'}
              </button>
            </div>
          </form>

          {/* Suggested options for quick selection */}
          <datalist id="bank-options">
            <option value="HDFC Bank" />
            <option value="ICICI Bank" />
            <option value="SBI" />
            <option value="Axis Bank" />
            <option value="Kotak Mahindra Bank" />
            <option value="Yes Bank" />
            <option value="IDFC FIRST Bank" />
            <option value="IndusInd Bank" />
            <option value="HSBC" />
            <option value="Citi" />
            <option value="American Express" />
            <option value="Standard Chartered" />
          </datalist>
          <datalist id="merchant-options">
            <option value="Amazon" />
            <option value="Flipkart" />
            <option value="Swiggy" />
            <option value="Zomato" />
            <option value="Uber" />
            <option value="Ola" />
            <option value="BigBasket" />
            <option value="MakeMyTrip" />
            <option value="BookMyShow" />
            <option value="Netflix" />
            <option value="Spotify" />
            <option value="Apple" />
            <option value="Google Play" />
            <option value="IRCTC" />
          </datalist>
          <datalist id="category-options">
            <option value="groceries" />
            <option value="dining" />
            <option value="travel" />
            <option value="fuel" />
            <option value="online shopping" />
            <option value="entertainment" />
            <option value="subscriptions" />
            <option value="bills & utilities" />
            <option value="electronics" />
            <option value="health & pharmacy" />
            <option value="education" />
            <option value="others" />
          </datalist>
        </div>
      </div>

      {/* Cards list */}
      <div className="cw-card-soft p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-slate-100">
            Your cards ({cards.length})
          </h2>
        </div>
        {cards.length === 0 ? (
          <p className="text-xs text-slate-500">
            No cards yet. Add one on the left to get started.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pr-3 font-medium">Card</th>
                  <th className="py-2 pr-3 font-medium">Category</th>
                  <th className="py-2 pr-3 font-medium text-right">Cashback %</th>
                  <th className="py-2 pr-3 font-medium text-right">Cap</th>
                  <th className="py-2 pr-3 font-medium text-right">Annual fee</th>
                </tr>
              </thead>
              <tbody>
                {cards.map((card) => (
                  <tr
                    key={card._id}
                    className="border-b border-slate-900/60 last:border-0"
                  >
                    <td className="py-1.5 pr-3">
                      <div className="flex flex-col">
                        <span className="text-slate-100">{card.cardName}</span>
                        <span className="text-slate-500">{card.bankName}</span>
                      </div>
                    </td>
                    <td className="py-1.5 pr-3 text-slate-300">
                      {card.category}
                    </td>
                    <td className="py-1.5 pr-3 text-right">
                      {card.cashbackPercent}%
                    </td>
                    <td className="py-1.5 pr-3 text-right">
                      {card.maxCap.toFixed
                        ? card.maxCap.toFixed(2)
                        : Number(card.maxCap).toFixed(2)}
                    </td>
                    <td className="py-1.5 pr-3 text-right">
                      {card.annualFee.toFixed
                        ? card.annualFee.toFixed(2)
                        : Number(card.annualFee).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recommendation + comparison */}
      {savingResult && (
        <div className="grid md:grid-cols-2 gap-5 items-start">
          {/* Recommendation card */}
          <div className="cw-card-soft p-4 space-y-3 border border-emerald-500/40">
            <h2 className="text-sm font-medium text-slate-100">Recommended card</h2>
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-4 space-y-1">
              <div className="text-xs uppercase tracking-wide text-emerald-300">
                Best match
              </div>
              <div className="text-lg font-semibold text-slate-50">
                {savingResult.bestCard.cardName}
              </div>
              <div className="text-sm text-slate-400">
                {savingResult.bestCard.bankName} · {savingResult.bestCard.category}
              </div>
              <div className="text-sm mt-2 text-emerald-300">
                Expected savings:{' '}
                <span className="font-semibold">
                  {savingResult.expectedSavings.toFixed(2)}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-300">
                {savingResult.explanation}
              </p>
            </div>
          </div>

          {/* Savings comparison */}
          <div className="cw-card-soft p-4 space-y-3">
            <h2 className="text-sm font-medium text-slate-100">
              Savings comparison
            </h2>
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse mb-3">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 pr-3 font-medium">Card</th>
                    <th className="py-2 pr-3 font-medium text-right">Cashback %</th>
                    <th className="py-2 pr-3 font-medium text-right">Max cap</th>
                    <th className="py-2 pr-3 font-medium text-right">Savings</th>
                  </tr>
                </thead>
                <tbody>
                  {savingResult.comparison.map((row) => (
                    <tr
                      key={row.cardId}
                      className="border-b border-slate-900/60 last:border-0"
                    >
                      <td className="py-1.5 pr-3">
                        <div className="flex flex-col">
                          <span className="text-slate-100">{row.cardName}</span>
                          <span className="text-slate-500">{row.bankName}</span>
                        </div>
                      </td>
                      <td className="py-1.5 pr-3 text-right">
                        {row.cashbackPercent}%
                      </td>
                      <td className="py-1.5 pr-3 text-right">
                        {row.maxCap.toFixed
                          ? row.maxCap.toFixed(2)
                          : Number(row.maxCap).toFixed(2)}
                      </td>
                      <td className="py-1.5 pr-3 text-right">
                        {row.savings.toFixed
                          ? row.savings.toFixed(2)
                          : Number(row.savings).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bar chart */}
            {comparisonData.length > 0 && (
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 10, fill: '#9ca3af' }}
                    />
                    <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#020617',
                        border: '1px solid #1f2937',
                        fontSize: 11,
                      }}
                    />
                    <Bar dataKey="savings" fill="#22c55e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

