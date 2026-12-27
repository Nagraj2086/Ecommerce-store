import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAdd = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    addToCart(product, 1);
  };

  return (
    <div className="border rounded p-3 flex flex-col gap-2">
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          className="h-40 w-full object-cover rounded"
        />
      )}
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">₹{product.price}</p>
      <button
        type="button"
        onClick={handleAdd}
        className="mt-auto bg-black text-white px-3 py-1.5 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
