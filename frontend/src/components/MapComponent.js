import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer,  Popup } from 'react-leaflet';
import axios from 'axios';
import CustomMarker from './MarkerComponent';

// Optional: import leaflet css
import 'leaflet/dist/leaflet.css';

const backendUrl = process.env.REACT_APP_BACKEND_URL ||'http://localhost:8000';

const MapComponent = () => {
  //const [shops, setShops] = useState([]);

  // Fetch shop markers from backend API
  /**useEffect(() => {
    axios.get(`${backendUrl}/api/shops`) 
      .then(response => {
        console.log(response.data);
        setShops(response.data);
      })
      .catch(error => {
        console.error('Error fetching shop data:', error);
      });
  }, []);**/
  const shops = [
  {
    id: 1,
    name: "Nairobi Supermarket",
    address: "Moi Avenue, Nairobi",
    latitude: -1.286389,
    longitude: 36.817223
  },
  {
    id: 2,
    name: "Java House",
    address: "Kenya Cinema, Nairobi",
    latitude: -1.28333,
    longitude: 36.81667
  },
  {
    id: 3,
    name: "Chandarana Foodplus",
    address: "Westlands, Nairobi",
    latitude: -1.266389,
    longitude: 36.801389
  },
  {
    id: 4,
    name: "Tuskys Supermarket",
    address: "Ngong Road, Nairobi",
    latitude: -1.309167,
    longitude: 36.769722
  },
  {
    id: 5,
    name: "QuickMart",
    address: "Kibera, Nairobi",
    latitude: -1.319167,
    longitude: 36.816389
  },
  {
    id: 6,
    name: "Eastleigh Market",
    address: "Eastleigh, Nairobi",
    latitude: -1.251389,
    longitude: 36.826389
  },
  {
    id: 7,
    name: "Gikambura Market",
    address: "Gikambura, Nairobi",
    latitude: -1.161389,
    longitude: 36.736389
  },
  {
    id: 8,
    name: "Lavington Mall",
    address: "Lavington, Nairobi",
    latitude: -1.263889,
    longitude: 36.772222
  },
  {
    id: 9,
    name: "Westgate Shopping Mall",
    address: "Westlands, Nairobi",
    latitude: -1.262222,
    longitude: 36.808611
  },
  {
    id: 10,
    name: "Sarit Centre",
    address: "Westlands, Nairobi",
    latitude: -1.269722,
    longitude: 36.808611
  }
];

  // Default position (e.g., center of your map)
  const centerPosition = [-1.286389, 36.817223];


  return (
    <MapContainer center={centerPosition} zoom={13} style={{ height: '100vh', width: '100%' }}>
      {/* TileLayer for map tiles */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {/* Render markers for each shop */}
      {shops.map((shop) => (
        <CustomMarker key={shop.id} position={[shop.latitude, shop.longitude]}>
          <Popup>
            <strong>{shop.name}</strong><br />
            {shop.address}
          </Popup>
        </CustomMarker>
      ))}
    </MapContainer>
  );
};

export default MapComponent;