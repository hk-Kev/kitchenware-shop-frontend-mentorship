import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { mockProducts } from "../../data/mockProducts";
import "../../styles/admin/AddProduct.css";

export default function EditProduct() {
  const navigate = useNavigate();

  // grabbing the id from the url
  const { id } = useParams();

  // finding the product we want to edit
  const product = mockProducts.find((p) => p.id === id);

  // only admins are allowed on this page, so check on load
  useEffect(() => {
    const savedUser = localStorage.getItem("kitchenbasics_user");
    const user = savedUser ? JSON.parse(savedUser) : null;
    if (!user || user.role !== "admin") {
      navigate("/signin");
    }
  }, [navigate]);

  // form fields, pre-filled with the product's current details
  const [title, setTitle] = useState(product ? product.title : "");
  const [category, setCategory] = useState(product ? product.category : "");
  const [price, setPrice] = useState(product ? product.price : "");
  const [description, setDescription] = useState(
    product ? product.description : ""
  );
  // whether we currently have this one in stock
  const [inStock, setInStock] = useState(product ? product.inStock : true);

  // controls the little "Changes saved successfully!" message under the form
  const [showSuccess, setShowSuccess] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // saving the edits back onto the product, including the stock status
    if (product) {
      product.title = title;
      product.category = category as typeof product.category;
      product.price = price;
      product.description = description;
      product.inStock = inStock;
    }
    // just showing the inline confirmation for now, no alert
    setShowSuccess(true);
  }

  return (
    <div className="admin-shell">
      {/* left sidebar, shared component, highlight manage products */}
      <AdminSidebar active="manage-products" />

      {/* main content on the right */}
      <div className="admin-main">
        {/* top bar */}
        <header className="admin-topbar">
          <div className="admin-topbar-title">Edit Product</div>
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
              <a href="/admin/manage-products">&larr; Back to Products</a>
            </div>

            <div className="admin-form-card">
              {/* if the id in the url does not match anything, say so */}
              {!product ? (
                <p>Sorry, we couldn't find that product.</p>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* basic info */}
                  <div className="admin-section">
                    {/* quick visual check for the admin so they know what they're editing */}
                    <div className="admin-edit-heading">
                      <img
                        className="admin-edit-thumb"
                        src={product.images[0]}
                        alt={product.title}
                      />
                      <h2 className="admin-section-title">Basic Information</h2>
                    </div>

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
                          <option value="Cookware">Cookware</option>
                          <option value="Tableware">Tableware</option>
                          <option value="Appliances">Appliances</option>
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
                            type="text"
                            placeholder="0.00"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="admin-field">
                        <label htmlFor="stock_status">Stock Status</label>
                        {/* value is a string, so compare to "true" to get the boolean back */}
                        <select
                          id="stock_status"
                          value={inStock ? "true" : "false"}
                          onChange={(e) => setInStock(e.target.value === "true")}
                        >
                          <option value="true">In Stock</option>
                          <option value="false">Out of Stock</option>
                        </select>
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

                  {/* buttons */}
                  <div className="admin-actions">
                    <button type="button" className="admin-btn-cancel">
                      Cancel
                    </button>
                    <button type="submit" className="admin-btn-save">
                      Save Changes
                    </button>
                  </div>

                  {/* subtle confirmation, only shows after a submit */}
                  {showSuccess && (
                    <p className="admin-success">Changes saved successfully!</p>
                  )}
                </form>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
