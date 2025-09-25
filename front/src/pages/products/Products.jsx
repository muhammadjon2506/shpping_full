import './Products.css';
import Product from './Product';
import { useEffect, useState } from 'react';
import { productsAPI, categoriesAPI } from '../../api/services';
import Loading from '../../components/Loading';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [titleInp, setTitleInp] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Products olish
        const productsRes = await productsAPI.getAll();
        setProducts(productsRes.data);

        // Categories olish
        try {
          const categoriesRes = await categoriesAPI.getAll();
          setCategories(categoriesRes.data);
        } catch (catErr) {
          setCategories([]);
        }

        setLoading(false);
      } catch (err) {
        setError(err.message || 'Server bilan aloqa yo‘q');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = products.filter(item => {
    const matchCategory =
      selectedCategory === 'all' || String(item.categoryId) === String(selectedCategory);

    const matchTitle = item.title?.toLowerCase().includes(titleInp.toLowerCase());

    return matchCategory && matchTitle;
  });

  if (loading) return <Loading message="Mahsulotlar yuklanmoqda..." />;
  if (error) return (
    <div className="status error">
      <h2>Xatolik: {error}</h2>
      <button onClick={() => window.location.reload()}>Qayta urinish</button>
    </div>
  );

  return (
    <div className="products">
      <h1>Our Products</h1>

      {/* 🔹 Filter */}
      <div className="filter">
        <button
          className={selectedCategory === 'all' ? 'active' : ''}
          onClick={() => setSelectedCategory('all')}
        >
          All
        </button>

        {categories && categories.length > 0 ? (
          categories.map(cat => (
            <button
              key={cat?.id || Math.random()}
              className={String(selectedCategory) === String(cat?.id) ? 'active' : ''}
              onClick={() => setSelectedCategory(cat?.id)}
            >
              {cat?.categoryName || "Unknown"}
            </button>
          ))
        ) : (
          <p>Categories yuklanmoqda...</p>
        )}

        <input
          type="text"
          value={titleInp}
          placeholder="Search product..."
          onChange={(e) => setTitleInp(e.target.value)}
        />
      </div>

      {/* 🔹 Product list */}
      <div className="container">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(item => (
            <Product key={item.id} item={item} />
          ))
        ) : (
          <p className="status">Mahsulotlar topilmadi...</p>
        )}
      </div>
    </div>
  );
};

export default Products;
