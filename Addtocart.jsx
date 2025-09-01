import React, { useContext } from "react";
import { useState } from "react";
import Navbarf from "./Navbarf";
import "./addtocart.css";
import { CartContext } from "./CartContext";

const Addtocart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
const[Ount,setOunt]=useState(0);
  return (
    <div>
      <Navbarf /><br /><br /><br /><br />
      <h2 style={{ textAlign: "center" }}>🛒 My Cart</h2>

      {cart.length === 0 ? (
        <p style={{ textAlign: "center" }}>Cart Khali hai!</p>
      ) : (
        <div className="cart-container">
          {cart.map((item, index) => (
            <div key={index} className="cart-box">
              <img id="imgs" src={item.img} alt={item.caption} />
              <div className="detail">
              <h1 id="caption">{item.caption}</h1>
              <p >{item.desc}</p>
               <p id="price">{item.price}</p>
              </div>
              <div className="coun">
                <button id="add" onClick={()=>{setOunt(Ount+1)}}>+</button>
                <p>{Ount}</p>
                <button id="ub" onClick={()=>{setOunt(Ount-1)}}>-</button><br />
                <div className="a">
                  TOTAL PRICE 399
                </div>
              </div>
             
              <button
                className="delete-btn"
                onClick={() => removeFromCart(index)}
              >
                ❌ Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Addtocart;
