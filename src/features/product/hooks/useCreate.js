// import { useEffect, useState } from 'react';
// import { createProduct } from '../services/productApi';

// export function useCreate() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect((payload) => {
//     createProduct(payload)
//       .then(setProducts)
//       .catch(setError)
//       .finally(() => setLoading(false));
//   }, []);

//   return { products, loading, error };
// }

import { useState } from "react";
import { createProduct } from "../services/productApi";

export function useCreate() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [product, setProduct] = useState(null);

  const create = async (payload) => {
    try {
      setLoading(true);
      setError(null);
      const result = await createProduct(payload);
      setProduct(result);
      return result;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error, product };
}
