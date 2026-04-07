import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ViewReview = () => {
    const{id} = useParams()
    const[reviews, setReviews] = useState([])
    useEffect(()=>{
        axios.get(`https://dreamlogin-tyxb.onrender.com/reviews`)
        .then((res)=>{     
            const filter = res.data.filter(
        (review)=> String (review.houseId) === String(id))
            setReviews(filter)
        })
        .catch((err)=>{
            console.log(err);  
        })
    }, [id]);
  return (
    <div>
        <h3>Customer Reviews</h3>
        <div className='row'>
           {reviews.length === 0 ? (
            <p> No reviews ye for the product.</p>
        ): (
            reviews.map((review, i) =>(
                <div className='col-md-4 mb-3' key={i}>
                    <div className='card p-3 shadow-sm'>
                         <h5>{review.name}</h5>
      <h6><span style={{background: 'green', color: 'white', padding: '2px'}} className='rounded-1'> {review.rating} ★ </span></h6>  
             <p>Email:{review.email}</p>
                    <p>{(review.review).substring(0, 30)}</p>
                        </div>
                </div>
            ))
        )}
        </div>
     
    </div>
  )
}

export default ViewReview