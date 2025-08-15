import { useState } from "react";
import { getAllOrder } from "../services/orderApi";

export default function useGetAll() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const getAll = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const order = await getAllOrder(data);
      setResult(order);
      return order;
    } catch (err) {
      setError(err);
      console.error("Get all Order failed", err);
    } finally {
      setLoading(false);
    }
  };

  return { getAll, loading, error, result };
}
