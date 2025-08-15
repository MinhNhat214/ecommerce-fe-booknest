import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = `${API_KEY}/v1/carts`;
const token = localStorage.getItem("token");

export async function addProductToCart(user_id, product_id, quantity) {
  try {
    const response = await axios.post(`${BASE_URL}/addproducttocart`, {
      user_id,
      product_id,
      quantity,
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to add product to cart");
  }
}

export async function getCartDetail(user_id) {
  try {
    const response = await axios.get(`${BASE_URL}/${user_id}`);
    return response.data;
  } catch (error) {
    throw new Error("Failed to add product to cart");
  }
}

export async function deleteCartItem(item_id) {
  try {
    const response = await axios.delete(`${BASE_URL}/${item_id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to delete Cart Item");
  }
}
