import { useEffect, useState } from "react";
import { variants } from "../../data/variants";
import styles from "./VariantSelector.module.scss";


const VariantSelector = () => {
  const colors = [
    ...new Set(
      variants.map((variant) => variant.color)
    ),
  ];

  const sizes = [
    ...new Set(
      variants.map((variant) => variant.size)
    ),
  ];

  const params = new URLSearchParams(
  window.location.search
);

const [selectedColor, setSelectedColor] =
  useState(
    params.get("color") || colors[0]
  );

const [selectedSize, setSelectedSize] =
  useState(
    params.get("size") || sizes[0]
  );
    useEffect(() => {
  const params = new URLSearchParams(
    window.location.search
  );

  params.set("color", selectedColor);
  params.set("size", selectedSize);

  const newUrl = `${
    window.location.pathname
  }?${params.toString()}`;

  window.history.replaceState(
    {},
    "",
    newUrl
  );
}, [selectedColor, selectedSize]);

  const selectedVariant = variants.find(
    (variant) =>
      variant.color === selectedColor &&
      variant.size === selectedSize
  );

  return (
    <div className={styles.section}>
      <h3 className={styles.heading}>
        Colour
      </h3>

      <div className={styles.options}>
        {colors.map((color) => (
          <button
  aria-label={`Select color ${color}`}
  key={color}
  className={`${styles.option} ${
    selectedColor === color
      ? styles.active
      : ""
  }`}
  onClick={() =>
    setSelectedColor(color)
  }
>
            {color}
          </button>
        ))}
      </div>

      <h3 className={styles.heading}>
        Size
      </h3>

      <div className={styles.options}>
        {sizes.map((size) => (
          <button
            key={size}
            className={`${styles.option} ${
              selectedSize === size
                ? styles.active
                : ""
            }`}
            disabled={
              variants.find(
                (variant) =>
                  variant.color ===
                    selectedColor &&
                  variant.size === size
              )?.stock === 0
            }
            onClick={() =>
              setSelectedSize(size)
            }
          >
            {size}
          </button>
        ))}
      </div>

      <p>
        Selected: {selectedColor} /{" "}
        {selectedSize}
      </p>

      {selectedVariant && (
        <p className={styles.stock}>
          {selectedVariant.stock === 0
            ? "Out of stock"
            : selectedVariant.stock <= 3
            ? `Only ${selectedVariant.stock} left`
            : `In stock (${selectedVariant.stock})`}
        </p>
      )}
    </div>
  );
};

export default VariantSelector;