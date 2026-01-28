import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import MapComponent from "./components/MapComponent";
import AddShopForm from "./components/addShopComponent";
import Login from "./pages/login";
import Signup from "./pages/signup";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/adminRouteComponent";

const backendUrl =
  process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

function App() {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    axios
      .get(`${backendUrl}/api/shops`)
      .then((res) => setShops(res.data))
      .catch((err) => console.error("Error fetching shops", err));
  }, []);

  return (
    <div>
      <h1>Shop Map System</h1>

      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Map */}
        <Route
          path="/map"
          element={
            <ProtectedRoute>
              <MapComponent shops={shops} />
            </ProtectedRoute>
          }
        />

        {/* Admin Only */}
        <Route
          path="/admin/upload"
          element={
            <AdminRoute>
              <AddShopForm
                onShopAdded={(newShop) =>
                  setShops((prev) => [...prev, newShop])
                }
              />
            </AdminRoute>
          }
        />

        {/* Default */}
        <Route path="*" element={<Navigate to="/map" />} />
      </Routes>
    </div>
  );
}

export default App;
