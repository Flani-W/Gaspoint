import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import axios from 'axios';
import 'leaflet/dist/leaflet.css';

// FIX MISSING MARKER ICONS
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const backendUrl = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';

const MapComponent = () => {
  const [shops, setShops] = useState([]);

  useEffect(() => {
    axios.get(`${backendUrl}/api/shops`)
      .then(res => {
        setShops(res.data);
        
      })
      .catch(err => {
        console.error("Error fetching shops:", err);
      });
  }, []);

  const centerPosition = [-1.286389, 36.817223];
  

  return (
    <MapContainer center={centerPosition} zoom={13} style={{ height: '100vh', width: '100%' }}>
      
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {shops.map((shop) => (
        <Marker 
          key={shop.id}
          position={[shop.latitude, shop.longitude]}
        >
          <Popup>{shop.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapComponent;
