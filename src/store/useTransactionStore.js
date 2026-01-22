import { create } from "zustand";

const getInitialTransactions = () => {
  const saved = localStorage.getItem("transactions");
  return saved ? JSON.parse(saved) : [];
};

export const useTransactionStore = create((set, get) => ({
  transactions: getInitialTransactions(),

  addTransaction: (transaction) => {
    set((state) => {
      const updated = [transaction, ...state.transactions];
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    });
  },

  deleteTransaction: (id) => {
    set((state) => {
      const updated = state.transactions.filter((t) => t.id !== id);
      localStorage.setItem("transactions", JSON.stringify(updated));
      return { transactions: updated };
    });
  },

  incomeTotal: () =>
    get().transactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + Number(t.amount), 0),

  expenseTotal: () =>
    get().transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + Number(t.amount), 0),

  balance: () => get().incomeTotal() - get().expenseTotal(),
}));
