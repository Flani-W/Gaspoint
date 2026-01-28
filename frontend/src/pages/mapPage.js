import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import MapComponent from "../components/MapComponent";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const backendUrl =
  process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

const MapPage = () => {
  const [shops, setShops] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/shops`)
      .then((res) => setShops(res.data))
      .catch((err) => console.error("Error loading shops", err));
  }, []);

  return (
    <>
      {/* Admin-only button */}
      {user?.role === "admin" && (
        <Link to="/admin/upload">
          <button style={{ marginBottom: "10px" }}>
            ➕ Add Shop
          </button>
        </Link>
      )}

      <MapComponent shops={shops} />
    </>
  );
};

export default MapPage;
