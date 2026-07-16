import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { mockProducts } from "../data/mockProducts";
import "../styles/ProductDetail.css";
// import ProductCard from "../components/ProductCard";

// rendering stars for the detail page, rounds to the nearest whole number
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
  category?: string;
  subcategory?: string;
  cartQty: number;
}

export default function ProductDetail() {
  //grabbing the id from the url
  const { id } = useParams();

  //finding the exact item in our mouck data

  const product = mockProducts.find((p) => p.id === id);

  // which thumbnail is picked
  const [activeImg, setActiveImg] = useState(0);
  // how many they wanna buy
  const [qty, setQty] = useState(1);

  // reading the url so we can check the hash
  const location = useLocation();

  // jumping to the reviews section if the url ends with #reviews
  useEffect(() => {
    if (location.hash === "#reviews") {
      document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  if (!product) {
    return (
      <div style={{ textAlign: "center", marginTop: "5rem" }}>
        <h2>Product not found</h2>
      </div>
    );
  }

  // runs when you hit Add to Cart
  function addToCart() {
    // safety check so typescript knows the product is really here
    if (!product) return;

    // grab whatever is already in local storage
    const saved = localStorage.getItem("kitchenbasics_cart");
    const cart: CartItem[] = saved ? JSON.parse(saved) : [];

    // check if this product is already in the cart
    const found = cart.find((item) => item.id === product.id);

    if (found) {
      // already there so just add the qty they picked
      found.cartQty = found.cartQty + qty;
    } else {
      // brand new item, add it with the picked qty
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        category: product.category,
        subcategory: product.subcategory,
        cartQty: qty,
      });
    }

    // saving to local storage
    localStorage.setItem("kitchenbasics_cart", JSON.stringify(cart));
  }

  return (
    <div className="pd-page">
      {/* breadcrumb thing */}
      <p className="pd-breadcrumb">
        {product.category} / {product.subcategory} / {product.title}
      </p>

      <div className="pd-layout">
        {/* left side, the pictures */}
        <div className="pd-images">
          {/* placeholder area */}
          <div className="pd-main-img"></div>

          <div className="pd-thumbs">
            {product.images.map((_, i) => (
              <button
                key={i}
                className={
                  "pd-thumb " + (activeImg === i ? "pd-thumb-active" : "")
                }
                onClick={() => setActiveImg(i)}
              ></button>
            ))}
          </div>
        </div>

        {/* right side, all the info */}
        <div className="pd-info">
          <div className="pd-badges">
            {product.inStock ? (
              <span className="pd-badge">IN STOCK</span>
            ) : (
              <span className="pd-badge">OUT OF STOCK</span>
            )}
          </div>

          <h1 className="pd-title">{product.title}</h1>
          <p className="pd-price">{product.price}</p>
          {/* customer reviews section, we scroll here on #reviews */}
          <div id="reviews" style={{ fontSize: "0.9rem", marginBottom: "1rem" }}>
            <h2 style={{ fontSize: "1rem" }}>Customer Reviews</h2>
            {renderStars(product.rating)} ({product.reviewCount} reviews)
          </div>

          <p className="pd-desc">{product.description}</p>

          {/* qty picker + add to cart button */}
          <div className="pd-buy-row">
            <div className="pd-qty">
              <label htmlFor="qty">QTY</label>
              <select
                id="qty"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
              >
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
              </select>
            </div>

            <button
              className="pd-cart-btn"
              disabled={!product.inStock}
              onClick={addToCart}
            >
              {product.inStock ? "Add to Cart" : "Sold Out"}
            </button>
          </div>

          {/* specs table */}
          <div className="pd-specs">
            <div className="pd-specs-head">Specifications</div>
            <table>
              <tbody>
                {Object.entries(product.specs).map(([key, value]) => (
                  <tr key={key}>
                    <th>{key}</th>
                    <td>{value as React.ReactNode}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
