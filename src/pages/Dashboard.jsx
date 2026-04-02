import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Header from '../components/Header';
import SummaryCards from '../components/SummaryCards';
import BalanceTrendChart from '../components/BalanceTrendChart';
import SpendingPieChart from '../components/SpendingPieChart';
import InsightsPanel from '../components/InsightsPanel';
import FiltersBar from '../components/FiltersBar';
import TransactionsTable from '../components/TransactionsTable';
import AddTransactionModal from '../components/AddTransactionModal';
import { useFinance } from '../context/FinanceContext';

const Dashboard = () => {
  const { role } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
            <p className="text-slate-500 text-sm mt-1">Track, manage, and analyze your finances.</p>
          </div>
          
          {role === 'Admin' && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg shadow-blue-600/20 font-medium transition-colors flex items-center gap-2"
            >
              <Plus size={18} />
              Add Transaction
            </button>
          )}
        </div>

        <SummaryCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
             <BalanceTrendChart />
          </div>
          <div className="lg:col-span-1 flex flex-col gap-6">
             <SpendingPieChart />
          </div>
        </div>

        <div className="mb-8">
          <InsightsPanel />
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-4">Transactions</h2>
          <FiltersBar />
          <TransactionsTable />
        </div>
      </main>

      {/* Admin Add Transaction Modal */}
      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default Dashboard;
