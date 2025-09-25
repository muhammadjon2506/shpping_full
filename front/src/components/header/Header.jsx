import { Link, NavLink, useNavigate } from "react-router-dom";
import "./Header.css";
import { FaShoppingCart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { logout } from "../../redux/slice/authSlice";
import { clearCart } from "../../redux/slice/cartSlice";

const Header = () => {
  const cartCount = useSelector((state) => state.cartItems.items.length);
  const wishlistCount = useSelector((state) => state.wishlist.items.length);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    // dispatch(clearWishlist()); // Vaqtinchalik izoh
    navigate("/login");
  };

  return (
    <header>
      <Link to="/" className="logo">
        Logo
      </Link>

      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/products">Products</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>

          {!isAuthenticated ? (
            <>
              <li>
                <NavLink to="/login">Login</NavLink>
              </li>
              <li>
                <NavLink to="/signup">Signup</NavLink>
              </li>
            </>
          ) : (
            <>
              <li>
                <NavLink to="/profile" className="profile-link">
                  {user?.name}
                </NavLink>
              </li>
              {user?.email === "admin@gmail.com" && (
                <li>
                  <NavLink to="/admin">Admin</NavLink>
                </li>
              )}
              <li>
                <button onClick={handleLogout} className="logout-btn">
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      <div className="cart-liked">
        <div className="liked">
          <Link to="/wishlist">
            <FaHeart />
          </Link>
          <span>{wishlistCount}</span>
        </div>
        <div className="cart">
          <Link to="/cart">
            <FaShoppingCart />
          </Link>
          <span>{cartCount}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
