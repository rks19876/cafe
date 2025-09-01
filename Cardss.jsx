// src/components/Cardss.jsx

import React from 'react';
import './Cardss.css'; // optional CSS file for styling

const Cardss = ({ title, imgsrc, price }) => {
  return (
    <div className="card">
      <img src={imgsrc} alt={title} className="card-img" />
      <h3>{title}</h3>
      <p>Price: ₹{price}</p>
    </div>
  );
};

export default Cardss;
