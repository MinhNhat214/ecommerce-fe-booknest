import { useState } from "react";
import { getAllOrderWithItem } from "../services/orderApi";

export default function useGetAllWithOrderItem() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const getAll = async (status) => {
    setLoading(true);
    setError(null);
    try {
      const order = await getAllOrderWithItem();
      const filtered = order.filter((item) => item.status === status);
      setResult(filtered);
      return filtered;
    } catch (err) {
      setError(err);
      console.error("Get all Order failed", err);
    } finally {
      setLoading(false);
    }
  };

  return { getAll, loading, error, result };
}
