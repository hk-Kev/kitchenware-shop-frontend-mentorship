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
      <div className="product-img-wrap">
        <img src={img} alt={title} className="product-img" />
        {/* add to cart button, sits in the corner of the image */}
        <button
          className="add-cart-btn"
          aria-label="Add to cart"
          onClick={(e) => {
            // stop the link from clicking
            e.preventDefault();
          }}
        >
          Add
        </button>
      </div>
      <h3 className="product-name">{title}</h3>
      <p className="product-price">{price} rwf</p>
    </Link>
  );
}
