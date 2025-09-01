import React from 'react'
import End from '../Component/Ends/End'
import Navbarf from '../Component/Navbarf'
import './signing.css';
const Signin = () => {
  
  return (
    <div>
 <Navbarf /><br /><br /><br />

       <div className="form"><br /><br /><br /><br />
      <h1>SIGN UP</h1><br /><br /><br />
      
     
<form >
<div className="inp1">
<label id='email'>EMAIL</label><br /><br />
<input  id="emai"type='Email' placeholder='Email....'/><br /><br />
</div>

<div className="inp2">
<label id='passw'>PASSWORD</label><br /><br />
<input id='pass'  placeholder='Password....'/><br /><br />

</div>

<div className="inp3">
<label id='confi'>CONFIRM PASSWORD</label><br /><br />
<input  id="conf"type='password' placeholder='Confirm Password...' /><br /><br />

</div><br /><br />
<input id='submi' type="Submit" />




</form>

      </div>
      <div className="end">
        <End />
      </div>

    </div>
  )
}

export default Signin
