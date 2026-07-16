import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Cart.css";

// typing the local storage stuff, shape of one thing in the cart
interface CartItem {
  id: string | number;
  title: string;
  price: string;
  category?: string;
  subcategory?: string;
  cartQty: number;
}

export default function Cart() {
  // grabbing whatever is saved in local storage, or an empty list if nothing
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("kitchenbasics_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // save to local storage every time the cart changes
  useEffect(() => {
    localStorage.setItem("kitchenbasics_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // plus button
  function increaseQty(id: string | number) {
    const updated = cartItems.map((item) =>
      item.id === id ? { ...item, cartQty: item.cartQty + 1 } : item,
    );
    setCartItems(updated);
  }

  // minus button, don't let it go under 1
  function decreaseQty(id: string | number) {
    const updated = cartItems.map((item) =>
      item.id === id && item.cartQty > 1
        ? { ...item, cartQty: item.cartQty - 1 }
        : item,
    );
    setCartItems(updated);
  }

  // delete button
  function removeItem(id: string | number) {
    const updated = cartItems.filter((item) => item.id !== id);
    setCartItems(updated);
  }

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
                  {/* minus button */}
                  <button
                    className="cart-qty-btn"
                    onClick={() => decreaseQty(item.id)}
                  >
                    -
                  </button>
                  <span className="cart-qty-num">{item.cartQty}</span>
                  {/* plus button */}
                  <button
                    className="cart-qty-btn"
                    onClick={() => increaseQty(item.id)}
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
                onClick={() => removeItem(item.id)}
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
