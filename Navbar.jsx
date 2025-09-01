import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'
import { } from '@fortawesome/free-brands-svg-icons'

import './Navbar.css'

import { faSearch } from '@fortawesome/free-solid-svg-icons'


const Navbar = ({onSearch}) => {
const [query, setQuery] = useState("");

  const handlechange = (e) => setQuery(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();                 // form submit default stop
    const q = query.trim();
    if (!q) return;
    onSearch?.(q);                      
 };

  return (
    <div>
      <div className="hero">
      <form className="search" onSubmit={handleSubmit}>
        <input  id="input" type="text" value={query} onChange={handlechange} placeholder='Search hrer .....'/>
         <button  type="submit" id='button'> <FontAwesomeIcon icon={faSearch} /></button>
        </  form>


      <div className="cont">     
<p><b>WELCOME!</b></p>
<p><b>WE SERVE THE RICHEST COFFEE IN THE CITY</b></p>
<p><b>BREW MOMENT. CREATE MEMORIES. SAVOR COFFEE</b></p>
<button className='order'>ORDER NOW</button>
      </div>
       


</div>
        
      </div>
    

  )
}

export default Navbar
