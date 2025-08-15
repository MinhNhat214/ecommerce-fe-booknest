import { useState } from "react";
import { updateOrder } from "../services/orderApi";

export default function useUpdate() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const update = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const order = await updateOrder(data);
      setResult(order);
      return order;
    } catch (err) {
      setError(err);
      console.error("update an Order failed", err);
    } finally {
      setLoading(false);
    }
  };

  return { update, loading, error, result };
}
