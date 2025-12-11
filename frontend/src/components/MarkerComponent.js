import React from 'react';
import { Marker, Popup } from 'react-leaflet';

const CustomMarker = ({ position, shop }) => {
  return (
    <Marker position={position}>
      <Popup>
        <div>
          <h3>{shop.name}</h3>
          <p>{shop.address}</p>
        </div>
      </Popup>
    </Marker>
  );
};

export default CustomMarker;