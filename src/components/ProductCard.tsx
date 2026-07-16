import "../styles/ProductCard.css";
import { Link } from "react-router-dom";

interface ProductCardProp {
  id: string | number;
  img: string;
  title: string;
  price: string;
  // optional so the home grid can skip them
  rating?: number;
  reviewCount?: number;
}

// figuring out how many stars to show, rounds to the nearest whole number
function renderStars(rating: number) {
  const filled = Math.round(rating);
  let stars = "";
  for (let i = 0; i < 5; i++) {
    // fill in the star if we're still under the rating, otherwise empty
    stars = stars + (i < filled ? "★" : "☆");
  }
  return stars;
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
  rating,
  reviewCount,
}: ProductCardProp) {
  // treat missing or placeholder images as no image
  const isPlaceholder = !img || img.includes("placeholder");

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
    // don't nest links, so the card is just a div now
    <div className="product-card">
      {/* image links to the product page */}
      <Link to={`/products/${id}`} className="product-img-wrap">
        {/* image fallback: placeholders show a plain gray box instead of a broken image */}
        {isPlaceholder ? (
          <div className="product-img product-img-fallback" />
        ) : (
          <img
            src={img}
            alt={title}
            className="product-img"
            // if the real image fails to load, swap in the gray box
            onError={(e) => {
              e.currentTarget.classList.add("product-img-fallback");
              e.currentTarget.removeAttribute("src");
            }}
          />
        )}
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
      </Link>
      {/* title also links to the product page */}
      <Link to={`/products/${id}`} className="product-link">
        <h3 className="product-name">{title}</h3>
      </Link>
      <p className="product-price">{price} rwf</p>
      {/* rating jumps straight to the reviews section, only if we have it */}
      {rating && (
        <Link to={`/products/${id}#reviews`} className="product-rating">
          {renderStars(rating)} ({reviewCount})
        </Link>
      )}
    </div>
  );
}
