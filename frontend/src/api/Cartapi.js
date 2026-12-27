import api from "./axios";

export const getCart = async () => {
  const response = await api.get("cart/", {
    requiresAuth: true,
  });

  return response.data;
};

export const addToCartAPI = async (
  productId,
  quantity = 1
) => {
  const response = await api.post(
    "cart/add/",
    {
      product_id: productId,
      quantity: quantity,
    },
    {
      requiresAuth: true,
    }
  );

  return response.data;
};

export const updateCartItemAPI = async (
  itemId,
  quantity
) => {
  const response = await api.patch(
    `cart/update/${itemId}/`,
    {
      quantity: quantity,
    },
    {
      requiresAuth: true,
    }
  );

  return response.data;
};

export const removeCartItemAPI = async (itemId) => {
  const response = await api.delete(
    `cart/remove/${itemId}/`,
    {
      requiresAuth: true,
    }
  );

  return response.data;
};

export const clearCartAPI = async () => {
  const response = await api.delete(
    "cart/clear/",
    {
      requiresAuth: true,
    }
  );

  return response.data;
};