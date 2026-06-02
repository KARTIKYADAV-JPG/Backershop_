import React, { useState } from 'react'
import Nav from '../components/Nav'
import './Orderonline.css'
import axios from 'axios'

function Orderonline() {
  const [data,setdata] = useState({ user:'', email:'', password:'' })
  const [msg,setMsg] = useState('')

  function chng(a){ setdata({...data,[a.target.name]:a.target.value}) }

  async function submit(b){
    b.preventDefault()
    setMsg('')
    try{
      const d = await axios.post('http://localhost:1000/login',data)
      setMsg(d.data.message || 'Account saved successfully')
      alert(d.data.message || 'Account saved successfully')
      setdata({ user:'', email:'', password:'' })
    }
    catch(z){
      const errorMsg = z.response?.data?.message || 'Backend not connected. Start Node server first.'
      setMsg(errorMsg)
      alert(errorMsg)
    }
  }

  return (
    <div className='orderonline'>
      <Nav/>
      <div className='main'>
        <div className='login-text'>
          <span>Welcome Back</span>
          <h2>Login to order fresh handmade bakery items.</h2>
          <p>Save your details and start shopping cakes, breads, cookies and pastries.</p>
        </div>
        <div className='main1'>
          <form onSubmit={submit}>
            <h1>LOGIN</h1>
            <p className='form-subtitle'>Enter your details</p>
            <div className='int'>
              <input value={data.user} onChange={chng} name='user' type='text' placeholder='Username' required/>
            </div>
            <div className='int'>
              <input value={data.email} onChange={chng} name='email' type='email' placeholder='Email' required/>
            </div>
            <div className='int'>
              <input value={data.password} onChange={chng} name='password' type='password' placeholder='Password' required/>
            </div>
            <div className='int1'>
              <button type='submit' className='bt'>Submit</button>
            </div>
            {msg && <p className='login-msg'>{msg}</p>}
            <div className='card'>
              <div className='child1'><p>Forgot <label><b>password?</b></label></p></div>
              <div className='child'><p>Don't have an account? <label><b>Sign up</b></label></p></div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
export default Orderonline
