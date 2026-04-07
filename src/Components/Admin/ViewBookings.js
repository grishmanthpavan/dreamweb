import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewBookings = () => {
  const{id} = useParams()
  const[bookings, setBookings] = useState([])
  useEffect(()=>{
    axios.get(`https://dreamlogin-tyxb.onrender.com/booking/`)
    .then((res)=>{
      setBookings(res.data)
    })
    .catch((err)=>{
      console.log(err);    
    })
}, [id]);
  
  return (
   
    <div  className='container p-5' >
 
      <div className='row'>
          {bookings.length === 0 ? (
            <p> No orders found.</p>
        ): (
            bookings.map((bookings, i) =>(
                <div className='col-md-4 mb-3' key={i}>
                    <div className='card p-3 shadow-sm'>
             <h6>bookingId: {bookings.houseId}</h6>
          <p>houseId: {bookings.houseId}</p>
         <p>cutomer: {bookings.name}</p>
         <p>Email: {bookings.email}</p>
           <p>mobile:{bookings.mobile}</p>
         <p>address:{bookings.address}</p>
         <p>status: {bookings.status}</p>
        
                        </div>
                </div>
            ))
        )}
      </div>
    </div>
  )
}

export default ViewBookings