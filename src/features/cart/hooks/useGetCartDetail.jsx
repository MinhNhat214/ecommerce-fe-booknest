
import { useState } from "react";
import { getCartDetail } from "../services/cartApi";

export function useGetCartDetail() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState({ items: [] });

  const get = async (user_id) => {
    setLoading(true);
    setError(null);

    try {
      const cartData = await getCartDetail(user_id);

      return setResult(cartData);
    } catch (err) {
      console.error("❌ Get cart detail failed:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { get, loading, error, result };
}

