import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import ProductDetail from "../pages/ProductDetail";
import Cart from "../pages/Cart";
import Catalog from "../pages/Catalog";
import Checkout from "../pages/Checkout";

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
        path: "login",
        element: <div>Login Page Placeholder</div>,
      },
      {
        path: "register",
        element: <div>Register Page Placeholder</div>,
      },
      {
        path: "dashboard",
        element: <div>Dashboard Page Placeholder</div>,
      },
    ],
  },
]);
