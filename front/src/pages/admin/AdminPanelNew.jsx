import React, { useState } from "react";
import { useSelector } from "react-redux";
import "./AdminPanel.css";

function AdminPanelNew() {
  const { data: products } = useSelector(state => state.products);
  const [user] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const categories = [
    "electronics",
    "jewelery", 
    "men's clothing",
    "women's clothing",
  ];

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!user || user.email !== "admin@gmail.com") {
    return (
      <div style={{ textAlign: "center", marginTop: "50px", padding: "2rem" }}>
        <h2>❌ Ruxsat yo'q</h2>
        <p>Siz admin emassiz yoki tizimga kirmagansiz.</p>
      </div>
    );
  }

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!title || !description || !price || !image) {
      setError("Iltimos, barcha maydonlarni to'ldiring");
      setLoading(false);
      return;
    }

    const newProduct = {
      title,
      description: description,
      price: price.toString(),
      fakePrice: (Number(price) + 10).toString(),
      starText: "5.0",
      credit: "Kredit",
      categoryId: 1,
      like: false,
      image,
    };

    try {
      const response = await fetch(
        "http://localhost:3000/api/datas",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newProduct),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Xatolik yuz berdi");
      }

      alert(data.message || "Mahsulot muvaffaqiyatli qo'shildi!");
      
      // Formani tozalash
      setTitle("");
      setDescription("");
      setPrice("");
      setCategory(categories[0]);
      setImage("");
    } catch (err) {
      setError(err.message || "Serverga ulanishda xatolik");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-panel">
      <h2 className="admin-title">🛠 Admin Panel — Mahsulot qo'shish</h2>

      <form onSubmit={handleAddProduct} className="admin-form">
        <input
          type="text"
          placeholder="Mahsulot nomi"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Mahsulot tavsifi"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Narxi"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="0"
          step="0.01"
          required
        />

        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="url"
          placeholder="Rasm URL manzili"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />

        {image && (
          <div className="image-preview">
            <img src={image} alt="Preview" />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Qo'shilmoqda..." : "➕ Qo'shish"}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <h3 className="product-list-title">📦 Hozirgi mahsulotlar ({products.length})</h3>
      <div className="product-list">
        {products.length === 0 ? (
          <p>Hech qanday mahsulot mavjud emas.</p>
        ) : (
          products.map((product, index) => (
            <div className="product-card" key={product.id || index}>
              <img src={product.image || "/placeholder.svg"} alt={product.title} />
              <h4>{product.title}</h4>
              <p className="price">${product.price}</p>
              <small>{product.category}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminPanelNew;
