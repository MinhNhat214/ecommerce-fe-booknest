import { useState } from "react";
import { deleteCartItem } from "../services/cartItemApi";

export default function useCartItem() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState({ items: [] });

  const deleteItem = async (carItemId) => {
    setLoading(true);
    setError(null);

    try {
      const deleteItems = await deleteCartItem(carItemId);
      
      return deleteItems;
    } catch (err) {
      console.error("delete cart item failed:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { deleteItem, loading, error, result };
}

