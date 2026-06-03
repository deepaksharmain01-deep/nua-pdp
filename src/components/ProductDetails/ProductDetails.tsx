import { useState } from "react";
import styles from "./ProductDetails.module.scss";

const ProductDetails = () => {
  const [open, setOpen] = useState("details");

  return (
    <div className={styles.wrapper}>
      <div className={styles.item}>
        <button
          onClick={() => setOpen(
            open === "details"
              ? ""
              : "details"
          )}
        >
          Product Details
        </button>

        {open === "details" && (
          <p>
            Premium quality product
            built for everyday use.
          </p>
        )}
      </div>

      <div className={styles.item}>
        <button
          onClick={() => setOpen(
            open === "shipping"
              ? ""
              : "shipping"
          )}
        >
          Shipping
        </button>

        {open === "shipping" && (
          <p>
            Delivered within
            3-5 business days.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;