import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <nav className="flex items-center justify-between px-6 py-3 border-b">
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart ({totalItems})</Link>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <span>{user.username}</span>
            <button type="button" onClick={logout} className="border px-2 py-1 rounded">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="border px-3 py-1 rounded">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}
