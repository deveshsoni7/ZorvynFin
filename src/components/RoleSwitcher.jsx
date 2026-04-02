import React from 'react';
import { Shield, User } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const RoleSwitcher = () => {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center bg-slate-100 p-1 rounded-full border border-slate-200/60 shadow-inner">
      <button
        onClick={() => setRole('Viewer')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
          role === 'Viewer' 
            ? 'bg-white text-slate-900 shadow-sm' 
            : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
        }`}
      >
        <User size={14} />
        Viewer
      </button>
      <button
        onClick={() => setRole('Admin')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
          role === 'Admin' 
            ? 'bg-amber-100 text-amber-900 shadow-sm border border-amber-200/50' 
            : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'
        }`}
      >
        <Shield size={14} />
        Admin
      </button>
    </div>
  );
};

export default RoleSwitcher;
