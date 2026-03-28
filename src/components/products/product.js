import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./product.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");

  const navigate = useNavigate();

  // TEMP ADMIN (you can improve later)
  const isAdmin = true;

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get(
      "https://dev-project-ecommerce.upgrad.dev/api/products"
    );
    setProducts(res.data);
  };

  const fetchCategories = async () => {
    const res = await axios.get(
      "https://dev-project-ecommerce.upgrad.dev/api/products/categories"
    );
    setCategories(res.data);
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `https://dev-project-ecommerce.upgrad.dev/api/products/${id}`,
        {
          headers: {
            "x-auth-token": localStorage.getItem("token"),
          },
        }
      );
      alert("Product deleted!");
      fetchProducts();
    } catch {
      alert("Delete failed");
    }
  };

  // FILTER + SORT
  let filteredProducts = [...products];

  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (item) => item.category === selectedCategory
    );
  }

  if (sortOption === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Products</h2>

      {/* ADD PRODUCT BUTTON */}
      {isAdmin && (
        <div style={{ textAlign: "center", marginBottom: "10px" }}>
          <button onClick={() => navigate("/add-product")}>
            Add Product
          </button>
        </div>
      )}

      {/* CATEGORIES */}
      <div style={{ textAlign: "center" }}>
        <button onClick={() => setSelectedCategory("All")}>All</button>
        {categories.map((cat, i) => (
          <button key={i} onClick={() => setSelectedCategory(cat)}>
            {cat}
          </button>
        ))}
      </div>

      {/* SORT */}
      <div style={{ textAlign: "center", margin: "10px" }}>
        <select onChange={(e) => setSortOption(e.target.value)}>
          <option value="">Default</option>
          <option value="high">Price High → Low</option>
          <option value="low">Price Low → High</option>
        </select>
      </div>

      {/* PRODUCTS */}
      <div className="products-container">
        {filteredProducts.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>

            <button onClick={() => navigate(`/product/${item.id}`)}>
              Buy
            </button>

            {isAdmin && (
              <div>
                <button onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;