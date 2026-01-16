import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition">
      <img
        src={product.image}
        className="w-full h-48 object-cover rounded-t"
        alt={product.name}
      />
      <div className="p-4">
        <h3 className="font-semibold">{product.name}</h3>
        <p className="text-green-600 font-bold">₵{product.price}</p>
        <Link
          to={`/products/${product.id}`}
          className="block mt-3 text-center bg-green-600 text-white py-2 rounded"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
