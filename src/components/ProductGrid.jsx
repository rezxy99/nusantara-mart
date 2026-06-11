import ProductCard from "./ProductCard";

function ProductGrid({
  products,
  onDetail,
  onAddCart,
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDetail={onDetail}
          onAddCart={onAddCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;