import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = `${API_KEY}/v1/product-images`;

export async function fetchProducts() {
  try {
    const response = await axios.get(BASE_URL);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch products");
  }
}

export async function fetchProductsWithImage() {
  try {
    const response = await axios.get(`${BASE_URL}/productwithimage`);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch product with image");
  }
}

export async function createProductImage() {
  try {
    const response = await axios.post(`${BASE_URL}/`, {
      product_id,
      image_url,
      is_primary,
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to create product image");
  }
}
