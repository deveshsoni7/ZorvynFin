import React, { createContext, useState, useEffect, useContext } from 'react';
import { initialTransactions } from '../data/mockData';

const FinanceContext = createContext();

export const useFinance = () => useContext(FinanceContext);

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('fin_transactions');
    if (saved) {
      return JSON.parse(saved);
    }
    return initialTransactions;
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('fin_role') || 'Viewer';
  });

  // State to handle searching, filtering and sorting locally on context 
  // though typically done in component, Context makes it easy to share globally.
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('Latest');

  useEffect(() => {
    localStorage.setItem('fin_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('fin_role', role);
  }, [role]);

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const restoreMockData = () => {
    setTransactions(initialTransactions);
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        role,
        setRole,
        addTransaction,
        deleteTransaction,
        restoreMockData,
        searchQuery,
        setSearchQuery,
        typeFilter,
        setTypeFilter,
        sortOrder,
        setSortOrder
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};
