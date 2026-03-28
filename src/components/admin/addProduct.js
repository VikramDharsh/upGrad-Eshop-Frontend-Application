import { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [data, setData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    manufacturer: "",
    availableItems: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post(
        "https://dev-project-ecommerce.upgrad.dev/api/products",
        data,
        {
          headers: {
            "x-auth-token": localStorage.getItem("token"),
          },
        }
      );

      alert("Product added successfully!");
    } catch {
      alert("Error adding product");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Product</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br />
      <input name="category" placeholder="Category" onChange={handleChange} /><br />
      <input name="price" placeholder="Price" onChange={handleChange} /><br />
      <input name="description" placeholder="Description" onChange={handleChange} /><br />
      <input name="manufacturer" placeholder="Manufacturer" onChange={handleChange} /><br />
      <input name="availableItems" placeholder="Stock" onChange={handleChange} /><br />

      <button onClick={handleSubmit}>Add Product</button>
    </div>
  );
}

export default AddProduct;