import { useState } from "react";
import { useCart } from "../../context/CartContext";

interface Props {
  product: any;
}

const AddToCart = ({
  product,
}: Props) => {
  const { cart, setCart }: any =
    useCart();

  const [added, setAdded] =
    useState(false);

  const handleAdd = () => {
    setCart([
      ...cart,
      {
        id: product.id,
        title: product.title,
      },
    ]);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <>
    <p>
  Cart Items: {cart.length}
</p>
      <button
        onClick={handleAdd}
        style={{
          width: "100%",
          padding: "16px",
          marginTop: "20px",
          border: "none",
          background: "#111",
          color: "#fff",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Add To Cart
      </button>

      {added && (
        <p
          style={{
            color: "green",
            marginTop: "8px",
          }}
        >
          Added to cart successfully
        </p>
      )}
    </>
  );
};

export default AddToCart;