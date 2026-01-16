export default function CartItem({ item, updateQty, remove }) {
  return (
    <div className="flex justify-between items-center border p-3 rounded">
      <div>
        <h3 className="font-bold">{item.name}</h3>
        <p>₵{item.price}</p>
      </div>

      <input
        type="number"
        min="1"
        value={item.qty}
        className="w-16 border"
        onChange={(e) => updateQty(item.id, Number(e.target.value))}
      />

      <button
        onClick={() => remove(item.id)}
        className="text-red-500"
      >
        Remove
      </button>
    </div>
  );
}
