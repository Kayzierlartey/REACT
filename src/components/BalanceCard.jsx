import { useTransactionStore } from "../store/useTransactionStore";

const BalanceCard = () => {
  const income = useTransactionStore((state) => state.incomeTotal());
  const expense = useTransactionStore((state) => state.expenseTotal());
  const balance = useTransactionStore((state) => state.balance());

  return (
    <div className="bg-white shadow-md rounded-md p-4 flex justify-around mt-4">
      <div className="text-green-600 font-bold">
        <p>Income</p>
        <p>₵{income}</p>
      </div>
      <div className="text-red-600 font-bold">
        <p>Expenses</p>
        <p>₵{expense}</p>
      </div>
      <div className={`${balance >= 0 ? "text-green-700" : "text-red-700"} font-bold`}>
        <p>Balance</p>
        <p>₵{balance}</p>
      </div>
    </div>
  );
};

export default BalanceCard;
