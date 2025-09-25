import "./Cart.css";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { 
  removeFromCart, 
  incrementQuantity, 
  decrementQuantity, 
  fetchCart,
  removeFromCartAsync 
} from "../../redux/slice/cartSlice";
import Loading from "../../components/Loading";

const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cartItems.items);
  const total = useSelector((state) => state.cartItems.total);
  const cartStatus = useSelector((state) => state.cartItems.status);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      dispatch(fetchCart(user.id));
    }
  }, [dispatch, isAuthenticated, user?.id]);

  const handleRemoveItem = async (item) => {
    if (isAuthenticated && item.id) {
    
      try {
        await dispatch(removeFromCartAsync(item.id)).unwrap();
      } catch (error) {
        console.error("Remove from cart error:", error);
        
        dispatch(removeFromCart(item.datas?.id || item.id));
      }
    } else {
      
      dispatch(removeFromCart(item.datas?.id || item.id));
    }
  };

  const handleIncrement = (id) => {
    dispatch(incrementQuantity(id));
  };

  const handleDecrement = (id) => {
    dispatch(decrementQuantity(id));
  };

  if (cartStatus === 'loading') {
    return <Loading message="Savatcha yuklanmoqda..." />;
  }

  if (!isAuthenticated) {
    return (
      <div className="cart-page empty">
        <h2>Savatchani ko'rish uchun tizimga kiring 🛒</h2>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty">
        <h2>Savatchangiz bo'sh 🛒</h2>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <table>
        <thead>
          <tr>
            <td>№</td>
            <td>Image</td>
            <td>Title</td>
            <td>Price</td>
            <td>Quantity</td>
            <td>Total</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item, index) => {
            const product = item.datas || item; // Backend yoki local data
            const quantity = item.quantity || 1;
            return (
              <tr key={item.id || index}>
                <td>{index + 1}</td>
                <td className="img">
                  <img src={product.image} alt={product.title} className="cart-img" />
                </td>
                <td>{product.title}</td>
                <td>${product.price}</td>
                <td>
                  <div className="quantity-controls">
                    <button onClick={() => handleDecrement(product.id)}>-</button>
                    <span>{quantity}</span>
                    <button onClick={() => handleIncrement(product.id)}>+</button>
                  </div>
                </td>
                <td>${(product.price * quantity).toFixed(2)}</td>
                <td>
                  <button className="remove-btn" onClick={() => handleRemoveItem(item)}>
                    ❌
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="cart-total">
        <h2>Umumiy summa: <span>${total.toFixed(2)}</span></h2>
        <button className="checkout-btn">To'lovga o'tish</button>
      </div>
    </div>
  );
};

export default Cart;
