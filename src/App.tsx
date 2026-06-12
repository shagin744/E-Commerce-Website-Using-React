import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import ProductPage from "./pages/ProductPage";
import SearchPage from "./pages/SearchPage";
import Wishlist from "./pages/Wishlist";
import "./index.css";
       
function AppContent() {
  const { cartCount } = useCart();
  const router = createBrowserRouter([
    { path: "/", element: (<><Navbar cartCount={cartCount} /><main className="pb-20"><Home /></main><Footer /></>) },
    { path: "/product/:id", element: <ProductPage /> },
    { path: "/cart", element: <CartPage /> },
    { path: "/checkout", element: <Checkout /> },
    { path: "/order-success", element: <OrderSuccess /> },
    { path: "/search", element: <SearchPage /> },
    { path: "/category/:categoryId", element: <CategoryPage /> },
    { path: "/wishlist", element: <Wishlist /> },
    { path: "*", element: <Navigate to="/" replace /> },
  ]);

  return <RouterProvider router={router} />;
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
