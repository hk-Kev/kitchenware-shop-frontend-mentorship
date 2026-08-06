import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import ProductDetail from "../pages/ProductDetail";
import Cart from "../pages/Cart";
import Catalog from "../pages/Catalog";
import Checkout from "../pages/Checkout";
import SignIn from "../pages/SignIn";
import SignUp from "../pages/SignUp";
import AccountSettings from "../pages/AccountSettings";
import OrderSuccess from "../pages/OrderSuccess";
import NotFound from "../pages/NotFound";
import AddProduct from "../pages/admin/AddProduct";
import ManageProducts from "../pages/admin/ManageProducts";
import EditProduct from "../pages/admin/EditProduct";
import ProtectedRoute from "../components/admin/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true, // This makes Home load on the default '/' path
        element: <Home />,
      },
      {
        path: "products",
        element: <Catalog />,
      },
      {
        path: "products/:id",
        element: <ProductDetail />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "success",
        element: <OrderSuccess />,
      },
      {
        path: "signin",
        element: <SignIn />,
      },
      {
        path: "signup",
        element: <SignUp />,
      },
      {
        path: "account",
        element: <AccountSettings />,
      },
      {
        path: "dashboard",
        element: <div>Dashboard Page Placeholder</div>,
      },
      {
        // catch-all, any url we don't know about lands on the 404 page
        // (kept inside MainLayout so the navbar and footer still show)
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    // admin panel has its own sidebar/topbar, so keep it outside MainLayout.
    // the guard sits on the parent so every page under it is covered
    path: "/admin",
    element: <ProtectedRoute />,
    children: [
      {
        path: "add-product",
        element: <AddProduct />,
      },
      {
        path: "manage-products",
        element: <ManageProducts />,
      },
      {
        // edit page for a single product, id comes from the url
        path: "edit-product/:id",
        element: <EditProduct />,
      },
    ],
  },
]);
