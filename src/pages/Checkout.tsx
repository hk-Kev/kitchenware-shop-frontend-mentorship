import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/Checkout.css";

export default function Checkout() {
  // so we can send them to the success page after they order
  const navigate = useNavigate();

  // grabbing global cart state
  const { cartItems, clearCart } = useCart();

  // flat shipping fee
  const shipping = 2000;

  // adding up the items, we remove the comma from "145,000" so we can do math
  const subtotal = cartItems.reduce((sum, item) => {
    const numericPrice = Number(item.price.replace(/,/g, ""));
    return sum + numericPrice * item.cartQty;
  }, 0);

  // final total is items plus the shipping fee
  const total = subtotal + shipping;

  // runs when they hit Place Order
  function placeOrder() {
    // passing the cart data before we delete it
    navigate("/success", { state: { purchasedItems: cartItems, subtotal, total } });
    // now empty the cart out
    clearCart();
  }

  return (
    <main className="checkout-page">
      <h1 className="checkout-title">Checkout</h1>

      <div className="checkout-layout">
        {/* left side, the checkout form */}
        <div className="checkout-form">
          <h2>Contact Info</h2>
          <label className="form-label">Email</label>
          <input className="form-input" type="email" placeholder="Email" />

          <h2>Shipping Address</h2>
          <label className="form-label">Name</label>
          <input className="form-input" type="text" placeholder="Name" />
          <label className="form-label">Street</label>
          <input className="form-input" type="text" placeholder="Street" />
          <label className="form-label">City</label>
          <input className="form-input" type="text" placeholder="City" />

          <h2>Payment Details</h2>
          <label className="form-label">Card Number</label>
          <input className="form-input" type="text" placeholder="Card Number" />
          <label className="form-label">Expiry</label>
          <input className="form-input" type="text" placeholder="MM/YY" />
          <label className="form-label">CVV</label>
          <input className="form-input" type="text" placeholder="CVV" />
        </div>

        {/* right side, order summary */}
        <div className="checkout-summary">
          <h2>Order Summary</h2>

          {/* read only list of what they are buying */}
          {cartItems.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.title} x {item.cartQty}
              </span>
              <span>{item.price} RWF</span>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{subtotal.toLocaleString()} RWF</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping.toLocaleString()} RWF</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>{total.toLocaleString()} RWF</span>
          </div>

          <button className="place-order-btn" onClick={placeOrder}>
            Place Order
          </button>
        </div>
      </div>
    </main>
  );
}
