import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { mockProducts } from "../../data/mockProducts";
import "../../styles/admin/ManageProducts.css";

export default function ManageProducts() {
  const navigate = useNavigate();

  // only admins are allowed on this page, so check on load
  useEffect(() => {
    const savedUser = localStorage.getItem("kitchenbasics_user");
    const user = savedUser ? JSON.parse(savedUser) : null;
    if (!user || user.role !== "admin") {
      navigate("/signin");
    }
  }, [navigate]);

  // load the products into state so we can remove them later
  const [products, setProducts] = useState(mockProducts);

  // what the admin typed in the search box
  const [search, setSearch] = useState("");

  // pagination state, showing 5 products per page
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  function handleDelete(id: string) {
    // removing item from state so it disappears from the table,
    // the row vanishing is enough confirmation so no alert
    setProducts(products.filter((p) => p.id !== id));
  }

  // filtering the products by name or category (case-insensitive)
  const filteredProducts = products.filter((p) => {
    const text = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(text) ||
      p.category.toLowerCase().includes(text)
    );
  });

  // work out how many pages we have based on the filtered list
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // slice out just the products for the current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pageProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
    // jump back to page 1 whenever the search changes
    setCurrentPage(1);
  }

  function goPrevious() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }

  function goNext() {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  }

  return (
    <div className="admin-shell">
      {/* left sidebar, shared component */}
      <AdminSidebar active="manage-products" />

      {/* main content on the right */}
      <div className="admin-main">
        {/* top bar */}
        <header className="admin-topbar">
          <div className="admin-topbar-title">Manage Products</div>
          <div className="admin-topbar-actions">
            <div className="admin-avatar">
              <span className="material-symbols-outlined">person</span>
            </div>
          </div>
        </header>

        {/* table area */}
        <main className="admin-canvas">
          <div className="manage-card">
            <div className="manage-header">
              <h2 className="manage-title">Inventory</h2>
              <p className="manage-subtitle">
                Manage your product catalog, update stock, and edit details.
              </p>
            </div>

            {/* search box to filter by name or category */}
            <div className="manage-search">
              <input
                type="text"
                className="manage-search-input"
                placeholder="Search by name or category..."
                value={search}
                onChange={handleSearchChange}
              />
            </div>

            <table className="manage-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th className="manage-action-col">Action</th>
                </tr>
              </thead>
              <tbody>
                {pageProducts.map((product) => (
                  <tr key={product.id}>
                    <td className="manage-product-cell">
                      <img
                        className="manage-thumb"
                        src={product.images[0]}
                        alt={product.title}
                      />
                      <span className="manage-product-name">
                        {product.title}
                      </span>
                    </td>
                    <td className="manage-muted">{product.category}</td>
                    <td>{product.price} RWF</td>
                    <td>
                      {/* showing if we have it in the warehouse */}
                      {product.inStock ? (
                        <span className="manage-badge manage-badge-in">
                          In Stock
                        </span>
                      ) : (
                        <span className="manage-badge manage-badge-out">
                          Out of Stock
                        </span>
                      )}
                    </td>
                    <td className="manage-action-col">
                      {/* edit link goes to the separate edit page for this product */}
                      <Link
                        to={`/admin/edit-product/${product.id}`}
                        className="manage-edit-link"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="manage-delete-btn"
                        onClick={() => handleDelete(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* previous / next pagination controls */}
            <div className="manage-pagination">
              <button
                type="button"
                className="manage-page-btn"
                onClick={goPrevious}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span className="manage-page-info">
                Page {currentPage} of {totalPages || 1}
              </span>
              <button
                type="button"
                className="manage-page-btn"
                onClick={goNext}
                disabled={currentPage === totalPages || totalPages === 0}
              >
                Next
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
