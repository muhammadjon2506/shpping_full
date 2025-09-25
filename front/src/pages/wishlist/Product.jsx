import "./Product.css";
import { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import axios from "axios";

const Product = ({ product, userId }) => {
  const [isLiked, setIsLiked] = useState(product.like);

  const addToCart = async () => {
    try {
      await axios.post("http://localhost:3000/api/basket", {
        data_id: product.id,
        user_id: userId,
      });
      alert("Added to cart!");
    } catch (error) {
      console.error("Cart error:", error);
    }
  };

  const toggleLike = async () => {
    try {
      await axios.post("http://localhost:3000/api/liked", {
        data_id: product.id,
        user_id: userId,
      });
      setIsLiked(!isLiked);
    } catch (error) {
      console.error("Like error:", error);
    }
  };

  return (
    <div className="item">
      <div className="item-img">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="item-details">
        <h2>{product.title}</h2>
        <p>Price: ${product.price}</p>
        <div>
          <button className="addToCart" onClick={addToCart}>
            Add to Cart
          </button>
          <button className="like" onClick={toggleLike}>
            {isLiked ? <FaHeart className="icon" /> : <FaRegHeart className="icon" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
