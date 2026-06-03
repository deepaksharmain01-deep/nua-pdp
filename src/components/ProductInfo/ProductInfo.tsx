import styles from "./ProductInfo.module.scss";
import VariantSelector from "../VariantSelector/VariantSelector";
import QuantitySelector from "../QuantitySelector/QuantitySelector";
import AddToCart from "../AddToCart/AddToCart";
import ProductDetails from "../ProductDetails/ProductDetails";
<ProductDetails />
import DeliveryEstimate from "../DeliveryEstimate/DeliveryEstimate";
<DeliveryEstimate />

import ProductBadge from "../ProductBadge/ProductBadge";
<ProductBadge />
import ReviewStars from "../ReviewStars/ReviewStars";
<ReviewStars />
interface ProductInfoProps {
  title: string;
  price: number;
  category: string;
  description: string;
  product: any;
}

const ProductInfo = ({
  title,
  price,
  category,
  description,
  product,
}: ProductInfoProps) => {
  return (
    <div className={styles.info}>
      <p className={styles.brand}>
        {category}
      </p>

      <h1 className={styles.title}>
        {title}
      </h1>

      <h2 className={styles.price}>
        ${price}
      </h2>

      <VariantSelector />

      <QuantitySelector />

      <AddToCart product={product} />

      <p
        style={{
          marginTop: "20px",
          color: "#666",
          lineHeight: 1.6,
        }}
      >
        {description}
      </p>
    </div>
  );
};

export default ProductInfo;