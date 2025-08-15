import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = `${API_KEY}/v1/orders`;
const token = localStorage.getItem("token");

export async function createOrder(data) {
  try {
    const response = await axios.post(`${BASE_URL}/checkout`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to create order");
  }
}

export async function updateOrder(data) {
  try {
    const { id, updates } = data;

    const response = await axios.patch(`${BASE_URL}/${id}`, updates, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error) {
    throw new Error("Failed to create order");
  }
}

export async function getAllOrder(data) {
  try {
    const response = await axios.get(`${BASE_URL}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to get all order");
  }
}

export async function getAllOrderWithItem() {
  try {
    const response = await axios.get(`${BASE_URL}/orderswithorderitems`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to get all order with item");
  }
}
