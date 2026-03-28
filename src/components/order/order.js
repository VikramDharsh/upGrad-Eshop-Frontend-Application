import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function Order() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [product, setProduct] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");

  const [newAddress, setNewAddress] = useState({
    name: "",
    contactNumber: "",
    city: "",
    street: "",
    state: "",
    zipcode: "",
  });

  useEffect(() => {
    fetchProduct();
    fetchAddresses();
  }, []);

  // Fetch product
  const fetchProduct = async () => {
    const res = await axios.get(
      `https://dev-project-ecommerce.upgrad.dev/api/products/${id}`
    );
    setProduct(res.data);
  };

  // Fetch addresses
  const fetchAddresses = async () => {
    const res = await axios.get(
      "https://dev-project-ecommerce.upgrad.dev/api/addresses",
      {
        headers: {
          "x-auth-token": localStorage.getItem("token"),
        },
      }
    );
    setAddresses(res.data);
  };

  // Add new address
  const handleAddAddress = async () => {
    await axios.post(
      "https://dev-project-ecommerce.upgrad.dev/api/addresses",
      newAddress,
      {
        headers: {
          "x-auth-token": localStorage.getItem("token"),
        },
      }
    );
    alert("Address added!");
    fetchAddresses();
  };

  // Place order
  const handleOrder = async () => {
    if (!selectedAddress) {
      alert("Please select address!");
      return;
    }

    await axios.post(
      "https://dev-project-ecommerce.upgrad.dev/api/orders",
      {
        quantity: 1,
        product: id,
        address: selectedAddress,
      },
      {
        headers: {
          "x-auth-token": localStorage.getItem("token"),
        },
      }
    );

    alert("Order placed successfully!");
    navigate("/");
  };

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Page</h2>

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <h3>Product Details</h3>
          <p>{product.name}</p>
          <p>₹{product.price}</p>
          <button onClick={() => setStep(2)}>Next</button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div>
          <h3>Select Address</h3>

          <select onChange={(e) => setSelectedAddress(e.target.value)}>
            <option value="">Select</option>
            {addresses.map((addr) => (
              <option key={addr.id} value={addr.id}>
                {addr.name} - {addr.city}
              </option>
            ))}
          </select>

          <h4>Add New Address</h4>

          <input placeholder="Name" onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })} />
          <br />
          <input placeholder="Contact" onChange={(e) => setNewAddress({ ...newAddress, contactNumber: e.target.value })} />
          <br />
          <input placeholder="City" onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
          <br />
          <input placeholder="Street" onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} />
          <br />
          <input placeholder="State" onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} />
          <br />
          <input placeholder="Zipcode" onChange={(e) => setNewAddress({ ...newAddress, zipcode: e.target.value })} />
          <br />

          <button onClick={handleAddAddress}>Add Address</button>

          <br /><br />
          <button onClick={() => setStep(1)}>Back</button>
          <button onClick={() => setStep(3)}>Next</button>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div>
          <h3>Confirm Order</h3>
          <p>Product: {product.name}</p>
          <p>Price: ₹{product.price}</p>

          <button onClick={() => setStep(2)}>Back</button>
          <button onClick={handleOrder}>Place Order</button>
        </div>
      )}
    </div>
  );
}

export default Order;