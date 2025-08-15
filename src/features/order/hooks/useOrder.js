import { useState } from 'react';
import { createOrder } from '../services/orderApi';

export default function useOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const create = async (data) => {
    setLoading(true);
    setError(null);
    try {
      const order = await createOrder(data);
      setResult(order);
      return order;
    } catch (err) {
      setError(err);
      console.error('create an Order failed', err);
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error, result };
}
