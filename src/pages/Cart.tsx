import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

export default function Cart() {
  // grabbing global cart state
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  // quick math to figure out the total price
  // we remove the comma from "145,000" so javascript can do math on it
  const subtotal = cartItems.reduce((sum, item) => {
    const numericPrice = Number(item.price.replace(/,/g, ""));
    return sum + numericPrice * item.cartQty;
  }, 0);

  // formatting the number back to a string with commas
  const formattedSubtotal = subtotal.toLocaleString();

  // if the cart is empty just show a little message
  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <h1 className="cart-title">Your Cart</h1>
        <p className="cart-empty">Your cart is empty.</p>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <h1 className="cart-title">
        Your Cart <span className="cart-count">({cartItems.length} items)</span>
      </h1>

      <div className="cart-layout">
        {/* left side, the list of items */}
        <div className="cart-items">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              {/* placeholder picture */}
              <div className="cart-item-img"></div>

              <div className="cart-item-info">
                <h3 className="cart-item-title">{item.title}</h3>
                {item.category && (
                  <p className="cart-item-cat">
                    {item.category} / {item.subcategory}
                  </p>
                )}
              </div>

              <div className="cart-item-actions">
                <div className="cart-qty-box">
                  {/* minus button, the context stops it going under 1 */}
                  <button
                    className="cart-qty-btn"
                    onClick={() => updateQuantity(item.id, item.cartQty - 1)}
                  >
                    -
                  </button>
                  <span className="cart-qty-num">{item.cartQty}</span>
                  {/* plus button */}
                  <button
                    className="cart-qty-btn"
                    onClick={() => updateQuantity(item.id, item.cartQty + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-price">{item.price} RWF</div>
              </div>

              {/* delete button */}
              <button
                className="cart-remove-btn"
                title="Remove item"
                onClick={() => removeFromCart(item.id)}
              >
                x
              </button>
            </div>
          ))}
        </div>

        {/* right side, order math */}
        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formattedSubtotal} RWF</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="summary-shipping">Calculated next</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>{formattedSubtotal} RWF</span>
          </div>

          {/* link over to the checkout page */}
          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout
          </Link>
          <p className="secure-text">Secure checkout by KitchenBasics</p>
        </div>
      </div>
    </main>
  );
}
