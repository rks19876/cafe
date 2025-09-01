import { faCircleUser } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom';
import { faCartPlus } from '@fortawesome/free-solid-svg-icons';

import './Navbarf.css'
const Navbarf = () => {
  return (
    <div>
      <div className="nav">
              <div className="logo">C💖FFEE💦 
                </div>
                
                <div className="con">
                  <Link to="/">HOME</Link>
                   <Link to="/coffee">COFFEE</Link>
                  <Link to="/bakery">BAKERY</Link>
                  <Link to="/Shope">SHOPE</Link>
                  <Link to="/About" >ABOUT</Link>
                </div>
                <div className="log"><FontAwesomeIcon  id="login" icon={faCircleUser} /><br /><Link to="/signin" id='logingg'>SIGNIN</Link>
                </div>
              <div className="addtocart">
       <Link to="/addtocart"><FontAwesomeIcon id="addto" icon={faCartPlus} /></Link>
      
        <div className="addcount">0</div>
      
      </div>
               
            </div>
    </div>
  )
}

export default Navbarf
