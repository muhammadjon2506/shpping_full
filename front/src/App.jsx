import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RoutesLayout from "./layouts/RoutesLayout";
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Cart from "./pages/cart/Cart";
import Wishlist from "./pages/wishlist/Wishlist";
import Products from "./pages/products/Products";
import Login from "./pages/login/Login";
import Signup from "./pages/Signup/Signup";
import AdminPanelNew from "./pages/admin/AdminPanelNew";
import Profile from "./pages/profile/Profile";
import ErrorBoundary from "./components/ErrorBoundary";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadUserFromStorage } from "./redux/slice/authSlice";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUserFromStorage());
  }, [dispatch]);

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <RoutesLayout />,
      children: [
        { index: true, element: <Home /> },
        { path: "products", element: <Products /> },
        { path: "about", element: <About /> },
        { path: "contact", element: <Contact /> },
        { path: "cart", element: <Cart /> },
        { path: "wishlist", element: <Wishlist /> },
        { path: "login", element: <Login /> },
        { path: "signup", element: <Signup /> },
        { path: "profile", element: <Profile /> },
        { path: "admin", element: <AdminPanelNew /> },
      ],
    },
    { path: "*", element: <h1>Page Not Found</h1> },
  ], {
    future: {
      v7_startTransition: true
    }
  });
  return (
    <ErrorBoundary>
      <RouterProvider router={routes} />
    </ErrorBoundary>
  );
};

export default App;

// https://fakestoreapi.com/products
