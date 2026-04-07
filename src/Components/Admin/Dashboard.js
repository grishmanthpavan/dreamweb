import React, { useContext, useEffect, useState } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { loginStatus } from '../../App'
import axios from 'axios'

const Dashboard = () => {
  const [details, setDetails] = useState({})
  const [token, setToken] = useContext(loginStatus)
  const [user, setUser] = useState("")
  const navigate = useNavigate()

 useEffect(() => {
  axios.get(`https://dreamlogin-tyxb.onrender.com/dashboard`,{
    headers:{
      'x-auth-token' : token
    }
  })
  .then((res)=>{
    setUser(res.data);
  })
  .catch((err)=>{
    console.log(err.data);
    
  })
   if (!token) {
    navigate('/admin')
  }
 })
  return (
    <section className='container-fluid'>
      <div className='row'>
        <aside className='col-lg-3'>
         <Link to={''}>
          <h2 className='btn'>Admin Dashboard</h2></Link>
          <Link to={`/dashboard/addhouse`}>
          <button>Add House</button>
          </Link>
          <Link to={`viewhouse`}>
            <button>View Houses</button>
            </Link>

              <Link to={`addreview`}>
              <button>Add Review</button></Link>
             <Link to={`viewreview`}>
              <button>View Reviews</button></Link>
                <button>Add Bookings </button>
                <Link to={`viewbookings`}>
                <button>View Bookings</button></Link>
              
                <button onClick={()=> setToken(false)}>LogOut</button> 
        </aside>
        <div className='col-lg-9'>
          <Outlet />
        </div>
      </div>
    </section>
  )
}

export default Dashboard