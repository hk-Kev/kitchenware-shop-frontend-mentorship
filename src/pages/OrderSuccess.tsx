import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/OrderSuccess.css";

// making a fake order number like "#KB-4821"
function makeOrderNumber() {
  // random 4 digit number between 1000 and 9999
  const digits = Math.floor(1000 + Math.random() * 9000);
  return "#KB-" + digits;
}

export default function OrderSuccess() {
  // only build the order number once so it doesn't change on re-render
  const [orderNumber] = useState(makeOrderNumber);

  return (
    <main className="success-page">
      {/* the thank you message at the top */}
      <div className="success-header">
        <div className="success-check">✓</div>
        <h1 className="success-title">Thank you, your order is confirmed!</h1>
        <p className="success-subtitle">
          We've received your order and will begin processing it shortly.
        </p>
      </div>

      {/* the receipt */}
      <div className="receipt-box">
        {/* order number + date */}
        <div className="receipt-meta">
          <h2 className="receipt-order-number">Order {orderNumber}</h2>
          <p className="receipt-date">Date: October 24, 2023</p>
        </div>

        {/* the items they bought */}
        <div className="receipt-items">
          <div className="receipt-item">
            <div className="receipt-item-thumb"></div>
            <div className="receipt-item-info">
              <div>
                <span className="receipt-item-name">
                  Professional Chef's Knife
                </span>
                <span className="receipt-item-qty">Qty: 1</span>
              </div>
              <span>$120.00</span>
            </div>
          </div>

          <div className="receipt-item">
            <div className="receipt-item-thumb"></div>
            <div className="receipt-item-info">
              <div>
                <span className="receipt-item-name">Non-Stick Skillet</span>
                <span className="receipt-item-qty">Qty: 2</span>
              </div>
              <span>$85.00</span>
            </div>
          </div>
        </div>

        {/* the totals */}
        <div className="receipt-summary">
          <div className="receipt-summary-row">
            <span>Subtotal</span>
            <span>$290.00</span>
          </div>
          <div className="receipt-summary-row">
            <span>Shipping</span>
            <span>$10.00</span>
          </div>
          <div className="receipt-summary-total">
            <span>Total</span>
            <span>$300.00</span>
          </div>
        </div>
      </div>

      {/* button to go back to the shop */}
      <div className="success-actions">
        <Link to="/products" className="continue-btn">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}
