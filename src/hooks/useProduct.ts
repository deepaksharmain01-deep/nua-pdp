import { useEffect, useState } from "react";
import type { Product } from "../types/product";
import { fetchProducts } from "../services/api";

export const useProduct = () => {
  const [product, setProduct] = useState<Product | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const products = await fetchProducts();

        const selectedProduct = products[0];

        setProduct(selectedProduct);
      } catch {
        setError("Unable to load product");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, []);

  return {
    product,
    loading,
    error,
  };
};