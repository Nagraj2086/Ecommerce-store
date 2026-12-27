import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);
const keyFor = (username) => `ecom_cart_${username}`;

function readCart(username) {
  if (!username) return [];
  try {
    const raw = localStorage.getItem(keyFor(username));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState(() => readCart(user?.username));
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    setItems(readCart(user?.username));
  }, [user?.username]);

  const persist = (username, nextItems) => {
    localStorage.setItem(keyFor(username), JSON.stringify(nextItems));
    setItems(nextItems);
  };

  const addToCart = (product, qty = 1) => {
    if (!user?.username) {
      return { ok: false, reason: "LOGIN_REQUIRED" };
    }
    if (!product?.id) {
      return { ok: false, message: "Invalid product." };
    }

    setActionLoading(true);
    try {
      const addQty = Math.max(1, Number(qty) || 1);
      const maxStock =
        typeof product.stock === "number" ? product.stock : Infinity;

      if (maxStock <= 0) {
        return { ok: false, message: "Product is out of stock." };
      }

      const existing = items.find((item) => item.id === product.id);
      const currentQty = existing ? existing.quantity : 0;
      const nextQty = Math.min(maxStock, currentQty + addQty);

      if (nextQty === currentQty) {
        return {
          ok: false,
          message: `Only ${maxStock} in stock.`,
        };
      }

      const nextItems = existing
        ? items.map((item) =>
            item.id === product.id ? { ...item, quantity: nextQty } : item
          )
        : [
            ...items,
            {
              id: product.id,
              name: product.name,
              price: Number(product.price),
              image: product.image || null,
              stock: typeof product.stock === "number" ? product.stock : null,
              quantity: nextQty,
            },
          ];

      persist(user.username, nextItems);
      return {
        ok: true,
        message: `${product.name} added to cart.`,
      };
    } finally {
      setActionLoading(false);
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (!user?.username) return;
    const nextQty = Number(quantity) || 0;

    if (nextQty <= 0) {
      persist(
        user.username,
        items.filter((item) => item.id !== productId)
      );
      return;
    }

    const nextItems = items.map((item) => {
      if (item.id !== productId) return item;
      const cap = typeof item.stock === "number" ? item.stock : nextQty;
      return { ...item, quantity: Math.min(cap, nextQty) };
    });

    persist(user.username, nextItems);
  };

  const removeFromCart = (productId) => {
    if (!user?.username) return;
    persist(
      user.username,
      items.filter((item) => item.id !== productId)
    );
  };

  const clearCart = () => {
    if (!user?.username) return;
    persist(user.username, []);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        totalPrice,
        actionLoading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
