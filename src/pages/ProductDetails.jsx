import { useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <p className="p-6">Product not found</p>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img src={product.image} className="w-full" />
      <h1 className="text-3xl font-bold mt-4">{product.name}</h1>
      <p className="mt-2">{product.description}</p>
      <p className="mt-2 font-bold">₵{product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-4 bg-green-600 text-white px-6 py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
