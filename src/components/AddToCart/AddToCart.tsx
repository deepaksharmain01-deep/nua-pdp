import { useCart } from "../../context/CartContext";

interface Props {
  product: any;
}

const AddToCart = ({
  product,
}: Props) => {
  const { cart, setCart }: any =
    useCart();

  const handleAdd = () => {
    setCart([
      ...cart,
      {
        id: product.id,
        title: product.title,
      },
    ]);
  };

  return (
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
  );
};

export default AddToCart;