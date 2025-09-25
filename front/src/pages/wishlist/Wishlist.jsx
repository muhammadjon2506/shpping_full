import "./Wishlist.css";
import Product from "../products/Product";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchWishlist } from "../../redux/slice/wishListSlice";
import Loading from "../../components/Loading";

const Wishlist = () => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const wishlistStatus = useSelector((state) => state.wishlist.status);

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      dispatch(fetchWishlist(user.id));
    }
  }, [dispatch, isAuthenticated, user?.id]);

  if (!isAuthenticated) {
    return (
      <div className="wishlist">
        <h1>Sevimlilar</h1>
        <p>Sevimli mahsulotlarni ko'rish uchun tizimga kiring.</p>
      </div>
    );
  }

  if (wishlistStatus === 'loading') {
    return <Loading message="Sevimli mahsulotlar yuklanmoqda..." />;
  }

  return (
    <div className="wishlist">
      <h1>Sevimli mahsulotlarim</h1>

      <div className="container">
        {wishlistItems.length === 0 ? (
          <p>Sevimli mahsulotlar yo'q.</p>
        ) : (
          wishlistItems.map((item) => (
            <Product 
              key={item.id} 
              item={item.liked_data || item} 
            /> 
          ))
        )}
      </div>
    </div>
  );
};

export default Wishlist;
