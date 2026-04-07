import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginStatus } from '../../App'
import axios from 'axios'

const AdminLogin = () => {
    const[details, setDetails] = useState({ email: '', password:'' }) 
    const [token, setToken] = useContext(loginStatus)
    const[error, setError] = useState(null)
    const navigate = useNavigate()
    const updateState = (e)=>{
       //console.log(e.target.value);
       setDetails({...details , [e.target.name]: e.target.value})
       
    }
    const submitHandler = (e)=>{
        e.preventDefault();

        console.log(details);
        const {email, password} = details

        axios.post(`https://dreamlogin-tyxb.onrender.com/login`, {email, password}) 
        .then((res)=>{
          console.log(res.data);
          setToken(res.data.token)
          navigate('/dashboard')
          alert("Login Successful")
        })
         .catch((err)=>{
          console.log(err.response?.data || err.message);
          
         })
             
     
    }

  return (
    <div className='text-center container p-5'>
        <div className='col-lg-6 shadow p-5 mx-auto'>
            <h2>Admin Login</h2>
            <form onSubmit={submitHandler}>
                {error && <p className='p-2 text-bg-danger'>{error}</p>}
                <input type='email' name='email' onChange={updateState} placeholder='Email Address' className='form-control mb-3'/>
                  <input type='password' name='password' onChange={updateState} placeholder='Password' className='form-control mb-3'/>
                    <input type='submit' className='form-control mb-3'/>
            </form>
        </div>
    </div>
  )
}

export default AdminLogin