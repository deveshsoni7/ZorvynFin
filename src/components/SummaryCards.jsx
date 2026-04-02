import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { calculateTotalBalance, calculateTotalIncome, calculateTotalExpenses } from '../utils/calculations';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const SummaryCard = ({ title, amount, type, icon: Icon }) => {
  const isPositive = amount >= 0;
  
  const bgColors = {
    balance: 'bg-blue-500/10 border-blue-200/50',
    income: 'bg-emerald-500/10 border-emerald-200/50',
    expense: 'bg-rose-500/10 border-rose-200/50'
  };

  const iconColors = {
    balance: 'text-blue-600 bg-blue-100',
    income: 'text-emerald-600 bg-emerald-100',
    expense: 'text-rose-600 bg-rose-100'
  };

  return (
    <div className={`p-6 rounded-3xl border ${bgColors[type]} shadow-sm backdrop-blur-sm transition-all hover:shadow-md`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-slate-600 font-medium">{title}</h3>
        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${iconColors[type]}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900">
          ${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
};

const SummaryCards = () => {
  const { transactions } = useFinance();
  
  const balance = calculateTotalBalance(transactions);
  const income = calculateTotalIncome(transactions);
  const expenses = calculateTotalExpenses(transactions);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <SummaryCard 
        title="Total Balance" 
        amount={balance} 
        type="balance" 
        icon={DollarSign} 
      />
      <SummaryCard 
        title="Total Income" 
        amount={income} 
        type="income" 
        icon={ArrowUpRight} 
      />
      <SummaryCard 
        title="Total Expenses" 
        amount={expenses} 
        type="expense" 
        icon={ArrowDownRight} 
      />
    </div>
  );
};

export default SummaryCards;
