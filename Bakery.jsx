import React from 'react'
import Navbarf from '../Component/Navbarf'
import End from '../Component/Ends/End'
import comm2 from '../assets/comm2.jpeg'
import comm1 from '../assets/comm1.jpeg'
import './bakery.css'
const Bakery = () => {
  return (
    <div>
        <Navbarf /><br /><br /><br /><br />
    
      <div className="mainbakery">
        <h1 id='manu'>COFFEE MANU</h1>
<div className="rowa">
  <div className="diva">
    <h1>HOT COFFEE</h1>
    <div className="divaa">
      <pre><br /><br />
      <p className='manu'>CAPPUCINO .................... ₹299</p><br />
      <p className='manu'>CAFE LATTE ....................₹299</p><br />
      <p className='manu'>VELVET COFFEE..................₹299</p><br />
      <p className='manu'>FLAT WHITE.....................₹299</p><br />
      <p className='manu'>CINNAMON COFFEE................₹299</p><br />
      <p className='manu'>ESPRESSO ..................... ₹299</p><br />
      <p className='manu'>VENILLA LATTE ................ ₹299</p><br />
      <p className='manu'>FILTER COFFEE .................₹299</p><br />
      <p className='manu'>MOCHO..........................₹299</p><br />
      <p className='manu'>AMERICANO .....................₹299</p>


</pre>
    </div>
  </div>
<div className="divb">
    <img src={comm1} /></div></div>
<div className="rowb">
  <div className="divc">
    <img src={comm2} />
  </div>
  <div className="divd">
<h1>COLD COFFEE</h1>
<div className="divdd">
<pre><br /><br />
      <p className='manuc'>VEGAN SHAKE .................... ₹299</p><br />
      <p className='manuc'>COLD COFFEE .................... ₹299</p><br />
      <p className='manuc'>COLD MOCHO..................     ₹299</p><br />
      <p className='manuc'>ICED TEA.....................    ₹299</p><br />
      <p className='manuc'>CHILLED LATTE................    ₹299</p><br />
      <p className='manuc'>BELGIAN CHOCOLATE ...............₹299</p><br />
      <p className='manuc'>CRUNCHY FRAPPE ................  ₹299</p><br />
      <p className='manuc'>CHOCOLATE SHAKE .................₹299</p><br />
      <p className='manuc'>FRAPPUCCINO......................₹299</p><br />
      <p className='manuc'>SPANISH LATTE....................₹299</p>


</pre>
</div>
    
  </div>
</div>
</div>
    
 
    
    
    
    
    
    <br /><br /><br /><br /><br /><End />
    </div>
  )
}

export default Bakery
