import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ViewReview from './Admin/ViewReview'


const HouseDetails = () => {
    const {id} = useParams()
    const[house, setHouse] = useState({})
    useEffect(()=>{
        axios.get(`https://dreamlogin-tyxb.onrender.com/${id}`)
        .then((res)=> setHouse(res.data))
        .catch((err) => console.log(err)
        )
    })
  return (
    <div className=' container p-5'>
        <div className='row'>
            <div className='col-lg-6'>
                <h2>{house.name}</h2>
        <p><span className='fw-bold'>Price: </span>{house.price}/-only</p>
        <p><span className='fw-bold'>Location: </span>{house.location}</p>
        <p><span className='fw-bold'>House Seller: </span>{house.seller}</p>
        <p><span className='fw-bold'>Description: </span>{house.description}</p>
       <Link to={`/booking/${house._id}`}>
        <button className='btn btn-primary'> Book Now</button>
       </Link>
       <span>  </span>
        <Link to={`/addreview/${house._id}`}>
         <button className='btn btn-warning'>Add Review</button>
        </Link>
            </div>
            <div className='col-lg-6'>
                <img src={house.Image} alt=''/>
            </div>
          <div className='col-lg-6'>
          <ViewReview />
          </div>
        </div>
    </div>
  )
}

export default HouseDetails