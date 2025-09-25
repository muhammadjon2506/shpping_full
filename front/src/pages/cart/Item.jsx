// src/components/Item.jsx
import { useDispatch } from "react-redux";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from "../../redux/slice/cartSlice";

const Item = ({ item, index }) => {
  const dispatch = useDispatch();

  return (
    <tr className="cart-item">
      <td>{index + 1}</td>
      <td>
        <img src={item.image} alt={item.title} />
      </td>
      <td>{item.title}</td>
      <td>${item.price}</td>
      <td className="quantity">
        <button
          className="action dec"
          onClick={() => dispatch(decrementQuantity(item.id))}
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          className="action inc"
          onClick={() => dispatch(incrementQuantity(item.id))}
        >
          +
        </button>
      </td>
      <td>${(item.price * item.quantity).toFixed(2)}</td>
      <td>
        <button
          className="action delete"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          🗑
        </button>
      </td>
    </tr>
  );
};

export default Item;
