import { useState } from "react";
import skilletImg from "../assets/images/skillet.png";
import "../styles/ProductDetail.css";

// just using the same pic 4 times for now
const thumbs = [skilletImg, skilletImg, skilletImg, skilletImg];

export default function ProductDetail() {
  // which thumbnail is picked
  const [activeImg, setActiveImg] = useState(0);
  // how many they wanna buy
  const [qty, setQty] = useState(1);

  return (
    <div className="pd-page">
      {/* breadcrumb thing */}
      <p className="pd-breadcrumb">Tools / Knives / Professional Chef's Knife</p>

      <div className="pd-layout">
        {/* left side, the pictures */}
        <div className="pd-images">
          <div className="pd-main-img">
            <img src={thumbs[activeImg]} alt="Professional Chef's Knife" />
          </div>

          <div className="pd-thumbs">
            {thumbs.map((img, i) => (
              <button
                key={i}
                className={"pd-thumb " + (activeImg === i ? "pd-thumb-active" : "")}
                onClick={() => setActiveImg(i)}
              >
                <img src={img} alt="thumbnail" />
              </button>
            ))}
          </div>
        </div>

        {/* right side, all the info */}
        <div className="pd-info">
          <div className="pd-badges">
            <span className="pd-badge">IN STOCK</span>
            <span className="pd-badge">HIGH CARBON STEEL</span>
          </div>

          <h1 className="pd-title">Professional Chef's Knife</h1>
          <p className="pd-price">85,000 rwf</p>

          <p className="pd-desc">
            The cornerstone of any kitchen setup. Forged from high-carbon
            stainless steel for exceptional edge retention and durability. The
            ergonomic handle provides balance and control for precise cutting,
            chopping, and slicing.
          </p>

          <ul className="pd-list">
            <li>8-inch blade length</li>
            <li>Full tang construction</li>
            <li>Hand wash only</li>
          </ul>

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

            <button className="pd-cart-btn">Add to Cart</button>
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
