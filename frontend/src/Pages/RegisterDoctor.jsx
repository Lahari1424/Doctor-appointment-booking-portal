import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../utils/api";

const RegisterDoctor = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    speciality: "",
    address: {
      street: "",
      city: "",
      state: "",
      pincode: "",
    },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (["street", "city", "state", "pincode"].includes(name)) {
      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await auth.registerDoctor(formData);
      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Doctor Registration</h2>
      {error && (
        <div className="text-red-500 bg-red-50 p-3 rounded mb-4">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          name="name" 
          value={formData.name} 
          onChange={handleChange} 
          placeholder="Name" 
          className="border p-2 w-full rounded"
          required 
        />
        <input 
          name="email" 
          type="email"
          value={formData.email} 
          onChange={handleChange} 
          placeholder="Email" 
          className="border p-2 w-full rounded"
          required 
        />
        <input 
          name="password" 
          type="password" 
          value={formData.password} 
          onChange={handleChange} 
          placeholder="Password" 
          className="border p-2 w-full rounded"
          required 
        />
        <input 
          name="speciality" 
          value={formData.speciality} 
          onChange={handleChange} 
          placeholder="Speciality" 
          className="border p-2 w-full rounded"
          required 
        />
        
        <div className="border p-4 rounded space-y-4">
          <h3 className="font-medium">Address Details</h3>
          <input 
            name="street" 
            value={formData.address.street} 
            onChange={handleChange} 
            placeholder="Street" 
            className="border p-2 w-full rounded"
            required 
          />
          <input 
            name="city" 
            value={formData.address.city} 
            onChange={handleChange} 
            placeholder="City" 
            className="border p-2 w-full rounded"
            required 
          />
          <input 
            name="state" 
            value={formData.address.state} 
            onChange={handleChange} 
            placeholder="State" 
            className="border p-2 w-full rounded"
            required 
          />
          <input 
            name="pincode" 
            value={formData.address.pincode} 
            onChange={handleChange} 
            placeholder="Pincode" 
            className="border p-2 w-full rounded"
            required 
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading}
          className={`bg-blue-500 text-white px-4 py-2 rounded w-full ${
            loading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'
          }`}
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default RegisterDoctor;
