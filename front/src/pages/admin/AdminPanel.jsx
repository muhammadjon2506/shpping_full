import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useProducts } from "../contexts/ProductContext";
import "../styles/AdminPanel.css";

function AdminPanel() {
  const { currentUser } = useAuth();
  const { products, setProducts } = useProducts();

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

  if (!currentUser || currentUser.email !== "admin@gmail.com") {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Siz admin emassiz yoki tizimga kirmagansiz.
      </p>
    );
  }

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setError("");

    if (!title || !description || !price || !image) {
      setError("Iltimos, barcha maydonlarni to‘ldiring");
      return;
    }

    const newProduct = {
      title,
      description,
      price: Number(price),
      category,
      image,
    };

    try {
      const res = await fetch("http://localhost:3000/productcr/postproductcr", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Xatolik yuz berdi");
      }

      setProducts((prev) => [...prev, data]);

      setTitle("");
      setDescription("");
      setPrice("");
      setCategory(categories[0]);
      setImage("");
    } catch (err) {
      setError(err.message || "Serverga ulanishda xatolik");
    }
  };

  return (
    <div className="admin-panel">
      <h2 className="admin-title">🛠 Admin Panel — Mahsulot qo‘shish</h2>

      <form onSubmit={handleAddProduct} className="admin-form">
        <input
          type="text"
          placeholder="Mahsulot nomi"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Mahsulot tavsifi"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="number"
          placeholder="Narxi"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Rasm URL manzili"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        {image && (
          <div className="image-preview">
            <img src={image} alt="Preview" />
          </div>
        )}

        <button type="submit">➕ Qo‘shish</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <h3 className="product-list-title">📦 Hozirgi mahsulotlar</h3>
      <div className="product-list">
        {products.length === 0 ? (
          <p>Hech qanday mahsulot mavjud emas.</p>
        ) : (
          products.map((p, index) => (
            <div className="product-card" key={index}>
              <img src={p.image || "/placeholder.svg"} alt={p.title} />
              <h4>{p.title}</h4>
              <p className="price">{p.price} so‘m</p>
              <small>{p.category}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
