import React from 'react'
import Navbarf from '../Component/Navbarf'
import './coffee.css'
const Coffee = ({ data, loading }) => {
   if (loading) return <p>Loading...</p>;
  return (
    <div>
        <Navbarf /><br /><br /><br /><br />
        <h1>COFFEE PAGE</h1>


      <h2>Search Results</h2>
      {(!data || data.length ===0) ? (
        <p>No coffee found</p>
      ) : (
        <ul>
             <div className="coffee-list">
      {data.map((item) => (
        <div key={item.id} className="coffee-card">
          <img src={item.image} alt={item.name} width="150" />
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>
        </div>
          ))}
           </div>
        </ul>
       
      )}
    





    </div>
  )
}

export default Coffee
