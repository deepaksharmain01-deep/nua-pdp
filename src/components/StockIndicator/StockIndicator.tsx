interface Props {
  stock: number;
}

const StockIndicator = ({
  stock,
}: Props) => {
  if (stock === 0) {
    return <p>Out of Stock</p>;
  }

  if (stock <= 3) {
    return (
      <p>
        Only {stock} left
      </p>
    );
  }

  return (
    <p>
      In Stock ({stock})
    </p>
  );
};

export default StockIndicator;