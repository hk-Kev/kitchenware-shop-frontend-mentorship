import "../styles/ProductCard.css";
import { Link } from "react-router-dom";

interface ProductCardProp {
  id: string | number;
  img: string;
  title: string;
  price: string;
}

export default function ProductCard({
  id,
  img,
  title,
  price,
}: ProductCardProp) {
  return (
    // link stuff, sends you to the product page
    <Link to={`/products/${id}`} className="product-card">
      <img src={img} alt={title} className="product-img" />
      <h3 className="product-name">{title}</h3>
      <p className="product-price">{price} rwf</p>
    </Link>
  );
}
