import { useEffect, useState } from 'react';
import { getProduct } from '../services/productApi';

export function useGet(productId) {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProduct(productId)
      .then((data) => setProduct(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return { product, loading, error };
}

