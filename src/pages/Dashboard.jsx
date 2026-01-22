import Header from "../components/Header";
import BalanceCard from "../components/BalanceCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <Header />
      <BalanceCard />
      <TransactionForm />
      <TransactionList />
    </div>
  );
};

export default Dashboard;
