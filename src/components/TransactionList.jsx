import { useTransactionStore } from "../store/useTransactionStore";
import TransactionItem from "./TransactionItem";

const TransactionList = () => {
  const transactions = useTransactionStore((state) => state.transactions);

  if (!transactions.length) {
    return <p className="text-center mt-4 text-gray-500">No transactions yet.</p>;
  }

  return (
    <div className="bg-white shadow-md rounded-md mt-4 p-2">
      {transactions.map((t) => (
        <TransactionItem key={t.id} transaction={t} />
      ))}
    </div>
  );
};

export default TransactionList;
