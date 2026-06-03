import { useEffect, useState } from "react";

const QuantitySelector = () => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const saved = localStorage.getItem(
      "quantity"
    );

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

  return (
    <div
      style={{
        marginTop: "24px",
      }}
    >
      <h3>Quantity</h3>

      <div
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "center",
        }}
      >
        <button
          onClick={() =>
            quantity > 1 &&
            setQuantity(quantity - 1)
          }
        >
          -
        </button>

        <span>{quantity}</span>

        <button
          onClick={() =>
            setQuantity(quantity + 1)
          }
        >
          +
        </button>
      </div>
    </div>
  );
};

export default QuantitySelector;