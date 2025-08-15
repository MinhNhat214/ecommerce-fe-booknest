import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = `${API_KEY}/v1/cart-items`;
const token = localStorage.getItem("token");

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
