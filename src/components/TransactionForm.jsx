import { useState } from "react";
import { useTransactionStore } from "../store/useTransactionStore";

const TransactionForm = () => {
  const addTransaction = useTransactionStore((state) => state.addTransaction);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Other");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    addTransaction({
      id: Date.now(),
      title,
      amount: Number(amount),
      type,
      category,
      date: new Date().toISOString().split("T")[0],
    });

    setTitle("");
    setAmount("");
  };

  return (
    <form className="bg-white shadow-md rounded-md p-4 mt-4" onSubmit={handleSubmit}>
      <div className="flex flex-col md:flex-row gap-2">
        <input
          type="text"
          placeholder="Title"
          className="border p-2 rounded flex-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          className="border p-2 rounded flex-1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        >
          <option>Other</option>
          <option>Food</option>
          <option>Transport</option>
          <option>Rent</option>
          <option>Utilities</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">
          Add
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
