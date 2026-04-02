import React from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const FiltersBar = () => {
  const { searchQuery, setSearchQuery, typeFilter, setTypeFilter, sortOrder, setSortOrder } = useFinance();

  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6">
      
      {/* Search Input */}
      <div className="relative w-full md:w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="text-slate-400" size={18} />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search transactions..." 
          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-sm"
        />
      </div>

      <div className="flex w-full md:w-auto gap-3">
        {/* Type Filter */}
        <div className="relative flex-1 md:flex-none">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Filter className="text-slate-400" size={16} />
          </div>
          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full pl-9 pr-8 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none text-sm text-slate-700 cursor-pointer transition-all"
          >
            <option value="All">All Types</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>

        {/* Sort Filter */}
        <div className="relative flex-1 md:flex-none">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <ArrowUpDown className="text-slate-400" size={16} />
          </div>
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full pl-9 pr-8 py-2 border border-slate-200 rounded-xl bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none text-sm text-slate-700 cursor-pointer transition-all"
          >
            <option value="Latest">Latest</option>
            <option value="Oldest">Oldest</option>
            <option value="HighToLow">Amount: High to Low</option>
            <option value="LowToHigh">Amount: Low to High</option>
          </select>
        </div>
      </div>

    </div>
  );
};

export default FiltersBar;
