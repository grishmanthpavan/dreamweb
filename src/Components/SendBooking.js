import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const SendBooking = () => {
    const {houseId} = useParams()
      const[booking, setBooking] = useState({houseId: houseId , status: 'Booked'})
      const[message, setMessage] = useState(null)
      const navigate = useNavigate()
  const changeBooking = ((e)=>{
    setBooking({...booking, [e.target.name]: e.target.value})
  })
  
  const submitHandler = (e)=>{
   e.preventDefault()
   console.log(booking);
   axios.post(`https://dreamlogin-tyxb.onrender.com/booking`, booking)
       .then((res)=> {
        console.log(res.data);
        navigate(`/purchase/${houseId}`)        
       })
      .catch((err)=>{
        setMessage(err.message);  
      }
   ) 
  }
  return (

    <div  className='container p-5 col-lg-6 mx-auto' >
      {message && <p className='p-5 text-center'>{message}</p>}
        <form onSubmit={submitHandler}>
            <input name='houseId'  onChange={changeBooking} disabled value={houseId}  className='form-control mb-3'/>
            <input name='name' onChange={changeBooking} placeholder='Enter Name' className='form-control mb-3'/>
        <input name='email' onChange={changeBooking} placeholder=' email Address' className='form-control mb-3'/>
    <input name='mobile' onChange={changeBooking} placeholder='Mobile Number' className='form-control mb-3'/>
    <input name='address' onChange={changeBooking} placeholder=' Address' className='form-control mb-3'/>
       <input name='state' onChange={changeBooking} placeholder='State' className='form-control mb-3'/>
          <input name='status' disabled onChange={changeBooking} placeholder='Status' className='form-control mb-3'/>
        
       <input type='submit' className='form-control mb-3'/>
        
        </form>
    </div>
  )
}

export default SendBooking
