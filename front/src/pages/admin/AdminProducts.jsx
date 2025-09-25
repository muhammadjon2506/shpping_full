import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../../redux/slice/productSlice";
import { useNavigate } from "react-router-dom";

const AdminProducts = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data: products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Rostdan ham o‘chirmoqchimisiz?")) {
      dispatch(deleteProduct(id));
    }
  };

  const handleEdit = (id) => {
    navigate(`/admin/edit-product/${id}`);
  };

  const handleCreate = () => {
    navigate("/admin/create-product");
  };

  return (
    <div className="admin-products">
      <h1>Admin Panel - Products</h1>

      <button onClick={handleCreate}>➕ Yangi mahsulot qo‘shish</button>

      {loading ? (
        <p>Yuklanmoqda...</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nomi</th>
              <th>Rasm</th>
              <th>Narxi</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>
                  <img src={item.image} alt={item.title} width="50" />
                </td>
                <td>${item.price}</td>
                <td>
                  <button onClick={() => handleEdit(item.id)}>✏️</button>
                  <button onClick={() => handleDelete(item.id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminProducts;
