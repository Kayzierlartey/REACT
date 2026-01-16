import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartItem from "../components/CartItem";

export default function Cart() {
  const { cart, updateQty, removeFromCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 && <p>Your cart is empty</p>}

      <div className="space-y-4">
        {cart.map(item => (
          <CartItem
            key={item.id}
            item={item}
            updateQty={updateQty}
            remove={removeFromCart}
          />
        ))}
      </div>

      <h2 className="text-xl font-bold mt-6">
        Total: ₵{total}
      </h2>

      <button className="mt-4 w-full bg-green-600 text-white py-3 rounded">
        Proceed to Checkout
      </button>
    </div>
  );
}
