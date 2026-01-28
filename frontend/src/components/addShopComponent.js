import React, { useState, useEffect,useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const backendUrl = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

const AddShopForm = ({ onShopAdded }) => {
    const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: "",
    latitude: "",
    longitude: "",
    description: ""
  });

  const [loading, setLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [message, setMessage] = useState("");


  

  // 🔥 Auto-fetch user location when component loads
  useEffect(() => {
    setGpsLoading(true);

    if (!navigator.geolocation) {
      setMessage("Geolocation not supported by your browser.");
      setGpsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));
        setGpsLoading(false);
      },
      (error) => {
        console.error("GPS Error:", error);
        setMessage("Unable to fetch your location. Please allow GPS access.");
        setGpsLoading(false);
      }
    );
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios
      .post(`${backendUrl}/api/shops/uploads`, formData)
      .then((res) => {
        setMessage("Shop added successfully!");
        setFormData({ name: "", latitude: "", longitude: "", description: "" });

        if (onShopAdded) onShopAdded(res.data);
      })
      .catch((err) => {
        console.error(err);
        setMessage("Error adding shop.");
      })
      .finally(() => setLoading(false));
  };

  

  return (
    <div style={styles.container}>
      <h2>Add New Shop</h2>

      {/* GPS Status */}
      {gpsLoading ? (
        <p style={{ color: "blue" }}>Getting your location...</p>
      ) : (
        formData.latitude &&
        formData.longitude && (
          <p style={{ color: "green" }}>
            📍 Location detected: {formData.latitude}, {formData.longitude}
          </p>
        )
      )}

      {message && <p>{message}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
        {/* Shop Name */}
        <input
          type="text"
          name="name"
          placeholder="Shop Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        {/* Latitude */}
        <input
          type="number"
          step="0.000001"
          name="latitude"
          placeholder="Latitude"
          value={formData.latitude}
          onChange={handleChange}
          required
          style={styles.input}
        />

        {/* Longitude */}
        <input
          type="number"
          step="0.000001"
          name="longitude"
          placeholder="Longitude"
          value={formData.longitude}
          onChange={handleChange}
          required
          style={styles.input}
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description (optional)"
          value={formData.description}
          onChange={handleChange}
          style={styles.textarea}
        ></textarea>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Saving..." : "Add Shop"}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    width: "300px",
    margin: "20px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
  },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    height: "80px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px",
    background: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default AddShopForm;
