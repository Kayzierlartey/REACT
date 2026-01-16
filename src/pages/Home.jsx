import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-green-900 text-white min-h-[80vh] flex items-center">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to ElectroMart
        </h1>
        <p className="text-lg mb-6">
          Explore cutting-edge technology · Premium quality · Great prices
        </p>
        <Link
          to="/products"
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
}
