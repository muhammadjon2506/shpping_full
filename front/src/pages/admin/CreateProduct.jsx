import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { createProduct } from "../../redux/slice/productSlice";
import { useNavigate } from "react-router-dom";

const CreateProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    image: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createProduct(form));
    navigate("/admin/products");
  };

  return (
    <div>
      <h2>Yangi Mahsulot Qo‘shish</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Nomi"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="image"
          placeholder="Rasm URL"
          value={form.image}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          type="number"
          placeholder="Narxi"
          value={form.price}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Tavsifi"
          value={form.description}
          onChange={handleChange}
        ></textarea>

        <button type="submit">Qo‘shish</button>
      </form>
    </div>
  );
};

export default CreateProduct;
