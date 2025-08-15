import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = `${API_KEY}/v1/products`;

const token = localStorage.getItem("token");
export async function fetchProducts() {
  try {
    const response = await axios.get(BASE_URL);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch products");
  }
}

export async function getAll() {
  try {
    const response = await axios.get(`${BASE_URL}/productwithimage`);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch product with image");
  }
}

export async function createProduct(payload) {
  try {
    const response = await axios.post(`${BASE_URL}/`, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to create product");
  }
}

export async function getProduct(payload) {
  try {
    const response = await axios.get(`${BASE_URL}/${payload}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to get product");
  }
}