import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin/AddProduct.css";

export default function AddProduct() {
  const navigate = useNavigate();

  // form fields, all controlled state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Product added successfully!");

    // clearing the form
    setTitle("");
    setCategory("");
    setPrice("");
    setStock("");
    setDescription("");
  }

  function handleLogout() {
    // kick the admin out and send them back to sign in
    localStorage.removeItem("kitchenbasics_user");
    navigate("/signin");
  }

  return (
    <div className="admin-shell">
      {/* left sidebar */}
      <nav className="admin-sidebar">
        <div className="admin-brand">
          <h1> Admin</h1>
          <p>KitchenBasics Management</p>
        </div>

        <div className="admin-nav-links">
          {/* these do not go anywhere yet */}
          <a href="#" className="admin-nav-link">
            Dashboard
          </a>
          <a href="#" className="admin-nav-link">
            Manage Products
          </a>
          {/* this is the page we are on, so mark it active */}
          <a href="#" className="admin-nav-link active">
            Add New Product
          </a>
          <a href="#" className="admin-nav-link">
            Customer Reviews
          </a>
          <a href="#" className="admin-nav-link">
            Order History
          </a>
        </div>

        {/* logout sits at the bottom */}
        <div className="admin-sidebar-footer">
          <button
            type="button"
            className="admin-logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* main content on the right */}
      <div className="admin-main">
        {/* top bar */}
        <header className="admin-topbar">
          <div className="admin-topbar-title">Add New Product</div>
          <div className="admin-topbar-actions">
            <div className="admin-avatar">
              <span className="material-symbols-outlined">person</span>
            </div>
          </div>
        </header>

        {/* form area */}
        <main className="admin-canvas">
          <div className="admin-form-wrap">
            <div className="admin-back">
              <a href="#">&larr; Back to Products</a>
            </div>

            <div className="admin-form-card">
              <form onSubmit={handleSubmit}>
                {/* basic info */}
                <div className="admin-section">
                  <h2 className="admin-section-title">Basic Information</h2>

                  <div className="admin-grid">
                    <div className="admin-field">
                      <label htmlFor="product_title">Product Title</label>
                      <input
                        id="product_title"
                        type="text"
                        placeholder="e.g. Stainless Steel Chef's Knife"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </div>

                    <div className="admin-field">
                      <label htmlFor="category">Category</label>
                      <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option value="" disabled>
                          Select category...
                        </option>
                        <option value="knives">Knives &amp; Cutlery</option>
                        <option value="cookware">Cookware</option>
                        <option value="utensils">Utensils</option>
                        <option value="storage">Storage</option>
                      </select>
                    </div>
                  </div>

                  <div className="admin-grid">
                    <div className="admin-field">
                      <label htmlFor="price">Price (USD)</label>
                      <div className="admin-price-wrap">
                        <span className="admin-price-symbol">$</span>
                        <input
                          id="price"
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={price}
                          onChange={(e) => setPrice(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="admin-field">
                      <label htmlFor="stock_quantity">Stock Quantity</label>
                      <input
                        id="stock_quantity"
                        type="number"
                        placeholder="0"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="admin-field">
                    <label htmlFor="product_description">
                      Product Description
                    </label>
                    <textarea
                      id="product_description"
                      rows={5}
                      placeholder="Detailed description of the product..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  </div>
                </div>

                {/* images section, just static placeholders for now */}
                {/* <div className="admin-section">
                  <h2 className="admin-section-title">Product Images</h2>

                  <div className="admin-upload">
                    <span className="material-symbols-outlined">
                      cloud_upload
                    </span>
                    <span className="admin-upload-main">
                      Upload Images Here
                    </span>
                    <span className="admin-upload-sub">
                      PNG, JPG, up to 5MB
                    </span>
                  </div>

                  <div className="admin-thumbs">
                    <div className="admin-thumb">
                      <span className="material-symbols-outlined">image</span>
                    </div>
                    <div className="admin-thumb">
                      <span className="material-symbols-outlined">image</span>
                    </div>
                    <div className="admin-thumb">
                      <span className="material-symbols-outlined">image</span>
                    </div>
                  </div>
                </div> */}

                {/* buttons */}
                <div className="admin-actions">
                  <button type="button" className="admin-btn-cancel">
                    Cancel
                  </button>
                  <button type="submit" className="admin-btn-save">
                    Save Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
