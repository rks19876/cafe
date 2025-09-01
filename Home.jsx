import './home.css'
import Navbar from '../Component/Navbar'
import End from '../Component/Ends/End'
import Card from '../Component/Cards/Card'
import Comment from '../Component/Comment/Comment'
import Navbarf from '../Component/Navbarf'
import { useNavigate } from 'react-router-dom';
const Home = ({onSearch}) => {
   const navigate = useNavigate();

  // yeh function Navbar ko denge
  const handlesearch = (q) => {
    onSearch(q);          // App.jsx me query set hoga -> API call hogi
    navigate('/coffee');  // turant Coffee page dikhao
  };

  return (
    <div>
     <Navbarf />
      <Navbar onSearch={handlesearch} />
      <Card />
     <div className="show">
      <div className="conte"><b>check out our best<br/> 
      coffee betans</b></div>
      <button className='pro'>Explore Our Products ››</button>
     </div>
     <Comment />   



<address>
<b>COFFEE SHOPE <br /> NEW DELHI</b>
</address>
<div className="map">
  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28017.097025699113!2d77.2029847021196!3d28.625651971737803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03a209f6b71b%3A0x29a0eb0177cabc2f!2sBlue%20Tokai%20Coffee%20Roasters%20%7C%20Connaught%20Place%2C%20N%20Block!5e0!3m2!1sen!2sin!4v1753771493414!5m2!1sen!2sin" width="600" height="450" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
</div>

      <div className="last">
        <div className="dis">
          <b id='min'>Join in one get 15% off! </b>
          <p id='gara'>subscribe to our recomended abd get 15% off discont code</p>
          <div className="sub">
            <input type="email" name="" id="in"  placeholder='Enter your email....'/>
            <button id='sub'>SUBSCRIBE</button>
          </div>
        </div>
        </div> 
        <End />
    </div>
  )
}

export default Home
