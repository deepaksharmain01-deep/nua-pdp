import { useState } from "react";
import styles from "./ProductGallery.module.scss";

interface ProductGalleryProps {
  title: string;
  image: string;
}

const ProductGallery = ({
  title,
  image,
}: ProductGalleryProps) => {
  const images = [image, image, image, image];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        <img
          src={images[activeIndex]}
          alt={title}
        />
      </div>

      <div className={styles.thumbnails}>
        {images.map((img, index) => (
          <button
            key={index}
            className={`${styles.thumbnail} ${
              activeIndex === index
                ? styles.active
                : ""
            }`}
            onClick={() =>
              setActiveIndex(index)
            }
          >
            <img
              src={img}
              alt={`${title}-${index}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;