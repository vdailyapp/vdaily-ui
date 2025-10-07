import React, { useMemo, useState } from 'react';

export default {};
type Transaction = {
  id: string;
  date: string;
  description: string;
  category: 'Income' | 'Expense';
  amount: number;
  status: 'Completed' | 'Pending';
};

const sampleTransactions: Transaction[] = [
  {
    id: 'TX-1056',
    date: '2024-03-18',
    description: 'Freelance Design',
    category: 'Income',
    amount: 1250,
    status: 'Completed',
  },
  {
    id: 'TX-1055',
    date: '2024-03-16',
    description: 'Coffee Shop',
    category: 'Expense',
    amount: -14.5,
    status: 'Completed',
  },
  {
    id: 'TX-1054',
    date: '2024-03-15',
    description: 'Subscription Renewal',
    category: 'Expense',
    amount: -32,
    status: 'Pending',
  },
  {
    id: 'TX-1053',
    date: '2024-03-14',
    description: 'Salary',
    category: 'Income',
    amount: 4800,
    status: 'Completed',
  },
  {
    id: 'TX-1052',
    date: '2024-03-12',
    description: 'Groceries',
    category: 'Expense',
    amount: -86.2,
    status: 'Completed',
  },
  {
    id: 'TX-1051',
    date: '2024-03-10',
    description: 'Stock Dividend',
    category: 'Income',
    amount: 210,
    status: 'Completed',
  },
  {
    id: 'TX-1050',
    date: '2024-03-09',
    description: 'Gym Membership',
    category: 'Expense',
    amount: -45,
    status: 'Pending',
  },
];

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

type SortOption = 'newest' | 'oldest' | 'highest' | 'lowest';

export const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Income' | 'Expense'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Pending'>('All');
  const [sortOption, setSortOption] = useState<SortOption>('newest');

  const { totalBalance, availableBalance, pendingBalance, incomingTotal, outgoingTotal } =
    useMemo(() => {
      const completed = sampleTransactions.filter(
        (transaction) => transaction.status === 'Completed',
      );
      const pending = sampleTransactions.filter((transaction) => transaction.status === 'Pending');
      const completedSum = completed.reduce((sum, transaction) => sum + transaction.amount, 0);
      const pendingSum = pending.reduce((sum, transaction) => sum + transaction.amount, 0);
      const income = sampleTransactions
        .filter((transaction) => transaction.category === 'Income')
        .reduce((sum, transaction) => sum + transaction.amount, 0);
      const expense = sampleTransactions
        .filter((transaction) => transaction.category === 'Expense')
        .reduce((sum, transaction) => sum + transaction.amount, 0);
      return {
        totalBalance: completedSum + pendingSum,
        availableBalance: completedSum,
        pendingBalance: pendingSum,
        incomingTotal: income,
        outgoingTotal: Math.abs(expense),
      };
    }, []);

  const filteredTransactions = useMemo(() => {
    return sampleTransactions
      .filter((transaction) => {
        const matchType = typeFilter === 'All' || transaction.category === typeFilter;
        const matchStatus = statusFilter === 'All' || transaction.status === statusFilter;
        const normalizedSearch = searchTerm.trim().toLowerCase();
        const matchSearch =
          normalizedSearch.length === 0 ||
          transaction.description.toLowerCase().includes(normalizedSearch) ||
          transaction.id.toLowerCase().includes(normalizedSearch);
        return matchType && matchStatus && matchSearch;
      })
      .sort((a, b) => {
        switch (sortOption) {
          case 'newest':
            return new Date(b.date).getTime() - new Date(a.date).getTime();
          case 'oldest':
            return new Date(a.date).getTime() - new Date(b.date).getTime();
          case 'highest':
            return b.amount - a.amount;
          case 'lowest':
            return a.amount - b.amount;
          default:
            return 0;
        }
      });
  }, [searchTerm, statusFilter, typeFilter, sortOption]);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-10">
        <section className="grid gap-6 md:grid-cols-3">
          <div className="col-span-2 rounded-2xl bg-slate-900 p-6 text-white md:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-300">Total Balance</p>
                <h1 className="mt-2 text-4xl font-semibold">
                  {currencyFormatter.format(totalBalance)}
                </h1>
              </div>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-slate-200">
                {filteredTransactions.length} recent transactions
              </span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-300">Available Balance</p>
                <p className="mt-2 text-xl font-semibold">
                  {currencyFormatter.format(availableBalance)}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-300">Pending Funds</p>
                <p className="mt-2 text-xl font-semibold">
                  {currencyFormatter.format(pendingBalance)}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wide text-slate-300">Monthly Net Flow</p>
                <p className="mt-2 text-xl font-semibold">
                  {currencyFormatter.format(incomingTotal - outgoingTotal)}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl bg-white/5 p-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-300">Incoming</p>
                  <p className="mt-1 text-lg font-semibold">
                    {currencyFormatter.format(incomingTotal)}
                  </p>
                </div>
                <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                  Income
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white/5 p-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-300">Outgoing</p>
                  <p className="mt-1 text-lg font-semibold">
                    {currencyFormatter.format(outgoingTotal)}
                  </p>
                </div>
                <div className="rounded-full bg-rose-500/20 px-3 py-1 text-xs font-semibold text-rose-200">
                  Expense
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Quick Actions</h2>
            <div className="mt-4 flex flex-col gap-3">
              <button className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-slate-700">
                Add Funds
              </button>
              <button className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
                Transfer Money
              </button>
              <button className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50">
                View Statements
              </button>
            </div>
          </div>
        </section>

        <section>
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col gap-2">
                <h2 className="text-xl font-semibold text-slate-900">Transaction History</h2>
                <p className="text-sm text-slate-500">
                  Review and filter your recent account activity.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Search
                  </label>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search by name or ID"
                    className="w-48 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Type
                  </label>
                  <select
                    value={typeFilter}
                    onChange={(event) =>
                      setTypeFilter(event.target.value as 'All' | 'Income' | 'Expense')
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  >
                    <option value="All">All</option>
                    <option value="Income">Income</option>
                    <option value="Expense">Expense</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </label>
                  <select
                    value={statusFilter}
                    onChange={(event) =>
                      setStatusFilter(event.target.value as 'All' | 'Completed' | 'Pending')
                    }
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  >
                    <option value="All">All</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Sort
                  </label>
                  <select
                    value={sortOption}
                    onChange={(event) => setSortOption(event.target.value as SortOption)}
                    className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  >
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                    <option value="highest">Highest amount</option>
                    <option value="lowest">Lowest amount</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead>
                  <tr className="text-left text-sm font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3">Transaction</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3 text-right">Amount</th>
                    <th className="px-4 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredTransactions.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500">
                        No transactions match your filters. Try adjusting your search.
                      </td>
                    </tr>
                  ) : (
                    filteredTransactions.map((transaction) => (
                      <tr key={transaction.id} className="text-sm text-slate-700">
                        <td className="px-4 py-4">
                          <div className="flex flex-col">
                            <span className="font-semibold text-slate-900">
                              {transaction.description}
                            </span>
                            <span className="text-xs text-slate-500">{transaction.id}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          {new Date(transaction.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              transaction.category === 'Income'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {transaction.category}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right font-semibold">
                          <span
                            className={
                              transaction.amount >= 0 ? 'text-emerald-600' : 'text-rose-600'
                            }
                          >
                            {currencyFormatter.format(transaction.amount)}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              transaction.status === 'Completed'
                                ? 'bg-slate-100 text-slate-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-4 rounded-xl bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">Helpful Tips</p>
                <p className="text-xs text-slate-500">
                  Combine filters and sorting to quickly find specific payments or deposits.
                </p>
              </div>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setTypeFilter('All');
                  setStatusFilter('All');
                  setSortOption('newest');
                }}
                className="self-start rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-white sm:self-auto"
              >
                Reset filters
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

// To use this story, ensure that you have React and Tailwind CSS set up in your project.
