import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../styles/admin/AddProduct.css";

export default function AddProduct() {
  const navigate = useNavigate();

  // only admins are allowed on this page, so check on load
  useEffect(() => {
    const savedUser = localStorage.getItem("kitchenbasics_user");
    const user = savedUser ? JSON.parse(savedUser) : null;
    if (!user || user.role !== "admin") {
      navigate("/signin");
    }
  }, [navigate]);

  // form fields, all controlled state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");

  // controls the little "Product added successfully!" message under the form
  const [showSuccess, setShowSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setShowSuccess(true);

    // clearing the form
    setTitle("");
    setCategory("");
    setPrice("");
    setStock("");
    setDescription("");
  }

  return (
    <div className="admin-shell">
      {/* left sidebar, now a shared component */}
      <AdminSidebar active="add-product" />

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
                      <label htmlFor="price">Price (RWF)</label>
                      <div className="admin-price-wrap">
                        <span className="admin-price-symbol">rwf</span>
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

                {/* subtle confirmation, only shows after a submit */}
                {showSuccess && (
                  <p className="admin-success">Product added successfully!</p>
                )}
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
