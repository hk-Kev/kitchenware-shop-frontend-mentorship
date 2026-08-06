import { RouterProvider } from "react-router-dom";
import { router } from "./routes/AppRouter";
import { CartProvider } from "./context/CartContext";

export default function App() {
  // wrapping everything so any page can reach the cart
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}
