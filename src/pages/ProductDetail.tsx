import { useState } from "react";
import { useParams } from "react-router-dom";
import { mockProducts } from "../data/mockProducts";
import "../styles/ProductDetail.css";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  //grabbing the id from the url
  const { id } = useParams();

  //finding the exact item in our mouck data

  const product = mockProducts.find((p) => p.id === id);

  // which thumbnail is picked
  const [activeImg, setActiveImg] = useState(0);
  // how many they wanna buy
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div style={{ textAlign: "center", marginTop: "5rem" }}>
        <h2>Product not found</h2>
      </div>
    );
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
            {product.images.map((img, i) => (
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
              <span className="pd-badge">HIGH CARBON STEEL</span>
            )}
          </div>

          <h1 className="pd-title">{product.title}</h1>
          <p className="pd-price">{product.price}</p>
          <div style={{ fontSize: "0.9rem", marginBottom: "1rem" }}>
            Rating: {product.rating} / 5 ({product.reviewCount} reviews)
          </div>

          <p className="pd-desc">{product.description}</p>

          {/* <ul className="pd-list">
            
            <li>8-inch blade length</li>
            <li>Full tang construction</li>
            <li>Hand wash only</li>
          </ul> */}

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

            <button className="pd-cart-btn" disabled={!product.inStock}>
              {product.inStock ? "Add to Cart" : "Sold Out"}
            </button>
          </div>

          {/* specs table */}
          <div className="pd-specs">
            <div className="pd-specs-head">Specifications</div>
            <table>
              <tbody>
                <tr>
                  <th>Material</th>
                  <td>High-Carbon Stainless Steel</td>
                </tr>
                <tr>
                  <th>Blade Length</th>
                  <td>8 inches (20.3 cm)</td>
                </tr>
                <tr>
                  <th>Weight</th>
                  <td>260g</td>
                </tr>
                <tr>
                  <th>Care</th>
                  <td>Hand wash, dry immediately</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
