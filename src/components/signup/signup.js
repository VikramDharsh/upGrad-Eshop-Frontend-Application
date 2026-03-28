import { useState } from "react";
import axios from "axios";

function Signup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    contactNumber: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async () => {
    // simple validation
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axios.post(
        "https://dev-project-ecommerce.upgrad.dev/api/auth/signup",
        {
          email: form.email,
          password: form.password,
          firstName: form.firstName,
          lastName: form.lastName,
          contactNumber: form.contactNumber,
        }
      );

      alert("Signup successful!");

      // redirect to login
      window.location.href = "/login";
    } catch (error) {
      alert("Signup failed!");
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      <input name="firstName" placeholder="First Name" onChange={handleChange} />
      <br /><br />

      <input name="lastName" placeholder="Last Name" onChange={handleChange} />
      <br /><br />

      <input name="email" placeholder="Email" onChange={handleChange} />
      <br /><br />

      <input name="password" type="password" placeholder="Password" onChange={handleChange} />
      <br /><br />

      <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />
      <br /><br />

      <input name="contactNumber" placeholder="Contact Number" onChange={handleChange} />
      <br /><br />

      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}

export default Signup;