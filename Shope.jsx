import React, { useState, useEffect, useContext } from 'react';
import End from '../Component/Ends/End';
import Navbarf from '../Component/Navbarf';
import './shope.css';

import { CartContext } from "./CartContext";


const Shope = () => {
  const [records, setRecords] = useState([]);
  const { addToCart } = useContext(CartContext) // 👈 cart ka function lelo
;
  useEffect(() => {
    fetch('/records.json') // keep records.json inside public/
      .then(res => res.json())
      .then(data => setRecords(data))
      .catch(err => console.error('Error fetching records:', err));
  }, []);

  return (
    <>
      <Navbarf /> <br /><br /><br /><br />
      <div className="inner">
        {records.map(record => (
          <div className="box" key={record.id}>
            <img src={record.img} alt={record.caption} />
            <br />
            {record.caption}
            <br />
            {record.price}
            <br />
            
            <button 
              className="btn" 
              onClick={() => addToCart(record)} // 👈 cart me add karo
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
      <br /><br /><br /><br /><br /><br /><br /><br /><br />
      <End />
    </>
  );
};

export default Shope;
