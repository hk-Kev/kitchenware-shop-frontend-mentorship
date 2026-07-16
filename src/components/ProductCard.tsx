import "../styles/ProductCard.css";
import { Link } from "react-router-dom";

interface ProductCardProp {
  id: string | number;
  img: string;
  title: string;
  price: string;
}

// shape of one thing in the cart
interface CartItem {
  id: string | number;
  title: string;
  price: string;
  img?: string;
  category?: string;
  subcategory?: string;
  cartQty: number;
}

export default function ProductCard({
  id,
  img,
  title,
  price,
}: ProductCardProp) {
  // runs when you click Add
  function addToCart() {
    // grab whatever is already in local storage
    const saved = localStorage.getItem("kitchenbasics_cart");
    const cart: CartItem[] = saved ? JSON.parse(saved) : [];

    // check if this product is already in the cart
    const found = cart.find((item) => item.id === id);

    if (found) {
      // already there so just bump the quantity
      found.cartQty = found.cartQty + 1;
    } else {
      // brand new item, add it with qty 1
      cart.push({ id, title, price, img, cartQty: 1 });
    }

    // saving to local storage
    localStorage.setItem("kitchenbasics_cart", JSON.stringify(cart));
  }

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
            addToCart();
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
