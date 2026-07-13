import "../styles/ProductGrid.css";
import ProductCard from "./ProductCard";

interface Product {
  id: string;
  img: string;
  title: string;
  price: string;
  category: string;
}

interface ProductGridProp {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProp) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          img={product.img}
          title={product.title}
          price={product.price}
        />
      ))}
    </div>
  );
}
