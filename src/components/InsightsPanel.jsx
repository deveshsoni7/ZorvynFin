import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { calculateTotalIncome, calculateTotalExpenses, getHighestSpendingCategory } from '../utils/calculations';
import { Lightbulb, TrendingUp, AlertTriangle } from 'lucide-react';

const InsightsPanel = () => {
  const { transactions } = useFinance();

  const income = calculateTotalIncome(transactions);
  const expenses = calculateTotalExpenses(transactions);
  const highestCategory = getHighestSpendingCategory(transactions);

  const getHealthMessage = () => {
    if (expenses === 0 && income === 0) return { title: "No activity yet", message: "Start logging transactions to see insights.", icon: Lightbulb, color: "text-blue-500", bg: "bg-blue-100" };
    if (income > expenses) return { title: "Looking good!", message: "You are maintaining a positive balance. Keep it up!", icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-100" };
    if (expenses > income) return { title: "Careful there!", message: "Your expenses are currently higher than your income.", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-100" };
    return { title: "Breaking even", message: "Your income and expenses are perfectly matched.", icon: Lightbulb, color: "text-amber-500", bg: "bg-amber-100" };
  };

  const health = getHealthMessage();
  const HealthIcon = health.icon;

  return (
    <div className="bg-slate-900 rounded-3xl p-6 shadow-md text-white">
      <div className="flex items-center gap-2 mb-6">
        <Lightbulb className="text-amber-400" size={24} />
        <h3 className="text-xl font-bold tracking-tight">Smart Insights</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Overall Health Insight */}
        <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50 flex gap-4 items-start">
          <div className={`p-2 rounded-xl mt-1 ${health.bg} ${health.color}`}>
            <HealthIcon size={20} />
          </div>
          <div>
            <h4 className="font-semibold text-slate-100 mb-1">{health.title}</h4>
            <p className="text-slate-400 text-sm leading-relaxed">{health.message}</p>
          </div>
        </div>

        {/* Highest Spending Insight */}
        {highestCategory && (
          <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50 flex gap-4 items-start">
            <div className="p-2 rounded-xl mt-1 bg-amber-100 text-amber-500">
              <TrendingUp size={20} />
            </div>
            <div>
              <h4 className="font-semibold text-slate-100 mb-1">Top Expense Category</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                You spent the most on <strong className="text-white">{highestCategory.name}</strong> 
                &nbsp;(${highestCategory.value}).
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InsightsPanel;
