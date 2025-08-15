import axios from 'axios';
const API_KEY = import.meta.env.VITE_API_KEY;
const API_URL = `${API_KEY}/v1/categories`;

export async function fetchCategories() {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch categories");
  }
}


