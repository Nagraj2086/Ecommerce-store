import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { user } = useAuth();
  const { items, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto my-10">
        <p>Please log in to view your cart.</p>
        <Link to="/login" className="underline">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto my-10 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">{user.username}&apos;s Cart</h2>
        {items.length > 0 && (
          <button type="button" onClick={clearCart} className="text-sm underline">
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-2">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-600">
                  ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="border px-2"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="border px-2"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 text-sm ml-2"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="text-right font-bold">Total: ₹{totalPrice}</div>
        </>
      )}
    </div>
  );
}
