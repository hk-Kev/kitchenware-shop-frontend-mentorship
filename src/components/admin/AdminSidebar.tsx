import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./AdminSidebar.css";

// extracting the sidebar so we do not repeat this on every admin page
// the "active" prop just tells us which link to highlight
export default function AdminSidebar({ active }: { active?: string }) {
  const { logout } = useAuth();

  function handleLogout() {
    logout();
  }

  return (
    <nav className="admin-sidebar">
      <div className="admin-brand">
        <h1>KitchenBasics Admin</h1>
        <p>KitchenBasics Management</p>
      </div>

      <div className="admin-nav-links">
        <a href="/" className="admin-nav-link">
          &larr; Back to Store
        </a>
        {/* this one does not go anywhere yet */}
        <a href="#" className="admin-nav-link">
          Dashboard
        </a>
        <a
          href="/admin/manage-products"
          className={
            active === "manage-products"
              ? "admin-nav-link active"
              : "admin-nav-link"
          }
        >
          Manage Products
        </a>
        <a
          href="/admin/add-product"
          className={
            active === "add-product"
              ? "admin-nav-link active"
              : "admin-nav-link"
          }
        >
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
  );
}
