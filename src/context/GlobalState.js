import React, { createContext, useContext, useState } from "react";

// Create a context with initial values
const GlobalContext = createContext({
  transactions: [],
  deleteTransaction: () => {},
  addTransaction: () => {},
});

// Custom hook to use the context
export const useGlobalContext = () => useContext(GlobalContext);

export const GlobalProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);

  const deleteTransaction = (id) => {
    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction.id !== id)
    );
  };

  const addTransaction = (transaction) => {
    setTransactions((prevTransactions) => [...prevTransactions, transaction]);
  };

  // Provide the context value
  const contextValue = {
    transactions,
    deleteTransaction,
    addTransaction,
  };

  return (
    <GlobalContext.Provider value={contextValue}>
      {children}
    </GlobalContext.Provider>
  );
};
