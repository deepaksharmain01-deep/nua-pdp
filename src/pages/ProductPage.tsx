import ProductGallery from "../components/Gallery/ProductGallery";
import ProductInfo from "../components/ProductInfo/ProductInfo";
import ReviewSection from "../components/ReviewSection/ReviewSection";
import Breadcrumbs from "../components/Breadcrumbs/Breadcrumbs";
import SkeletonLoader from "../components/SkeletonLoader/SkeletonLoader";
import ErrorState from "../components/ErrorState/ErrorState";
import { useProduct } from "../hooks/useProduct";
import styles from "./ProductPage.module.scss";

const ProductPage = () => {
  const { product, loading, error } = useProduct();

  if (loading) {
    return <SkeletonLoader />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
      />
    );
  }

  if (!product) {
    return null;
  }

  return (
    <>
      <main className={styles.page}>
        <Breadcrumbs />

        <ProductGallery
          title={product.title}
          image={product.image}
        />

        <ProductInfo
          product={product}
          title={product.title}
          price={product.price}
          category={product.category}
          description={product.description}
        />
      </main>

      <ReviewSection />
    </>
  );
};

export default ProductPage;