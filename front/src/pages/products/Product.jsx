import "./Product.css";
import { useState, useEffect } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { addToCart, addToCartAsync } from "../../redux/slice/cartSlice";
import { 
  addToWishlist, 
  removeFromWishlist, 
  addToWishlistAsync, 
  removeFromWishlistAsync 
} from "../../redux/slice/wishListSlice";
import { useDispatch, useSelector } from "react-redux";

const Product = ({ item }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    // Backend ma'lumotlari uchun liked_data ni tekshirish
    const isInWishlist = wishlistItems.some(wishlistItem => 
      (wishlistItem.liked_data?.id || wishlistItem.id) === item.id
    );
    setIsLiked(isInWishlist);
  }, [wishlistItems, item.id]);

  const handleWishlistToggle = async () => {
    if (!isAuthenticated) {
      alert("Iltimos, avval tizimga kiring");
      return;
    }

    setIsLoading(true);
    try {
      if (isLiked) {
        // Backend dan o'chirish
        await dispatch(removeFromWishlistAsync({ 
          productId: item.id, 
          userId: user.id 
        })).unwrap();
      } else {
        // Backend ga qo'shish
        await dispatch(addToWishlistAsync({ 
          product: item, 
          userId: user.id 
        })).unwrap();
      }
    } catch (error) {
      console.error("Wishlist error:", error);
      // Offline mode uchun local action
      if (isLiked) {
        dispatch(removeFromWishlist(item.id));
      } else {
        dispatch(addToWishlist(item));
      }
    }
    setIsLoading(false);
  };

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      // Offline mode - local storage
      dispatch(addToCart(item));
      return;
    }

    setIsLoading(true);
    try {
      // Backend ga qo'shish
      await dispatch(addToCartAsync({ 
        product: item, 
        userId: user.id 
      })).unwrap();
    } catch (error) {
      console.error("Cart error:", error);
      // Fallback - local storage
      dispatch(addToCart(item));
    }
    setIsLoading(false);
  };

  return (
    <div className="item">
      <div className="item-img">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="item-details">
        <h2>{item.title}</h2>
        <p className="price">${item.price}</p>

        <div className="actions">
          <button
            className="addToCart"
            onClick={handleAddToCart}
            disabled={isLoading}
          >
            {isLoading ? "Qo'shilmoqda..." : "Savatga qo'shish"}
          </button>

          <button
            className={`like ${isLiked ? "liked" : ""}`}
            onClick={handleWishlistToggle}
            disabled={isLoading}
          >
            {isLoading ? "..." : (isLiked ? <FaHeart className="icon" /> : <FaRegHeart className="icon" />)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
