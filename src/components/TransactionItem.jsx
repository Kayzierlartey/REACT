import { useTransactionStore } from "../store/useTransactionStore";

const TransactionItem = ({ transaction }) => {
  const deleteTransaction = useTransactionStore((state) => state.deleteTransaction);

  return (
    <div className="flex justify-between items-center p-2 border-b">
      <div>
        <p className="font-bold">{transaction.title}</p>
        <p className="text-sm text-gray-500">{transaction.category}</p>
      </div>
      <div className="flex items-center gap-4">
        <p className={`${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}>
          ₵{transaction.amount}
        </p>
        <button
          onClick={() => deleteTransaction(transaction.id)}
          className="text-red-500 hover:text-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TransactionItem;
