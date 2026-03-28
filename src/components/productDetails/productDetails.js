import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(
        `https://dev-project-ecommerce.upgrad.dev/api/products/${id}`
      );
      setProduct(response.data);
    } catch (error) {
      console.log("Error fetching product");
    }
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>
      <p>{product.description}</p>

      <button onClick={() => navigate(`/order/${id}`)}>
        Place Order
      </button>
    </div>
  );
}

export default ProductDetails;