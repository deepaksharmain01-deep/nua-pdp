import { useEffect, useState } from "react";

export const useCart = () => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const saved = localStorage.getItem("quantity");

    if (saved) {
      setQuantity(Number(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "quantity",
      String(quantity)
    );
  }, [quantity]);

  return {
    quantity,
    setQuantity,
  };
};