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
import AddProduct from "../pages/admin/AddProduct";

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
    ],
  },
  {
    // admin panel has its own sidebar/topbar, so keep it outside MainLayout
    path: "/admin/add-product",
    element: <AddProduct />,
  },
]);
