import React, { useMemo } from 'react';
import { Trash2 } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import EmptyState from './EmptyState';

const TransactionsTable = () => {
  const { 
    transactions, 
    role, 
    deleteTransaction, 
    restoreMockData,
    searchQuery, 
    typeFilter, 
    sortOrder 
  } = useFinance();

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(q) || 
        t.category.toLowerCase().includes(q)
      );
    }

    // Type Filter
    if (typeFilter !== 'All') {
      result = result.filter(t => t.type === typeFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (sortOrder === 'Latest') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortOrder === 'Oldest') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortOrder === 'HighToLow') {
        return b.amount - a.amount;
      }
      if (sortOrder === 'LowToHigh') {
        return a.amount - b.amount;
      }
      return 0;
    });

    return result;
  }, [transactions, searchQuery, typeFilter, sortOrder]);

  if (transactions.length === 0) {
    return (
      <EmptyState 
        type="empty" 
        action={
          <button 
            onClick={restoreMockData}
            className="px-5 py-2.5 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white rounded-xl shadow-md transition-colors font-medium flex items-center gap-2 mx-auto"
          >
            Restore Demo Data
          </button>
        }
      />
    );
  }

  if (filteredAndSortedTransactions.length === 0) {
    return <EmptyState type="search" />;
  }

  const getTypeStyle = (type) => {
    return type === 'Income' 
      ? 'bg-emerald-100 text-emerald-700' 
      : 'bg-rose-100 text-rose-700';
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200 text-sm font-semibold text-slate-500">
              <th className="py-4 px-6 font-medium whitespace-nowrap">Transaction</th>
              <th className="py-4 px-6 font-medium">Category</th>
              <th className="py-4 px-6 font-medium">Date</th>
              <th className="py-4 px-6 font-medium text-right">Amount</th>
              {role === 'Admin' && <th className="py-4 px-6 font-medium text-center w-16">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredAndSortedTransactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="py-4 px-6">
                  <div className="font-medium text-slate-900">{tx.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5 md:hidden">{tx.category}</div>
                </td>
                <td className="py-4 px-6 text-slate-600 hidden md:table-cell">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-600">
                    {tx.category}
                  </span>
                </td>
                <td className="py-4 px-6 text-slate-500 whitespace-nowrap">
                  {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="py-4 px-6 text-right">
                  <div className={`font-semibold ${tx.type === 'Income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                    {tx.type === 'Income' ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </div>
                  <div className={`text-[10px] uppercase tracking-wider font-bold mt-1 inline-block px-1.5 py-0.5 rounded ${getTypeStyle(tx.type)}`}>
                    {tx.type}
                  </div>
                </td>
                {role === 'Admin' && (
                  <td className="py-4 px-6 text-center">
                    <button 
                      onClick={() => deleteTransaction(tx.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                      title="Delete Transaction"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;
