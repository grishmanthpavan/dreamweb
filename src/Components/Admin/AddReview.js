import axios from 'axios'
import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

const AddReview = () => {
  const { houseId } = useParams();
  const [review, setReview] = useState({ houseId: houseId, name:"", email:"", rating:"",review:""});

  const changeReview = (e) => {
    setReview({ ...review, [e.target.name]: e.target.value })
  }

  const submithandler = (e) => {
    e.preventDefault()
    console.log(review)

    axios.post(`https://dreamlogin-tyxb.onrender.com/reviews`, review)
      .then((res) => {
       alert(' Your Review saved');
      })
      .catch((err) => console.log(err))
  }

  return (
    <div className='container p-5'>
      <div className='row'>
        <div className='col-lg-6'>
          <form onSubmit={submithandler}>

            <input name='houseId'  disabled value={houseId} className='form-control mb-3'  />
            <input name='name' onChange={changeReview} placeholder='Enter Name' className='form-control mb-3' />
            <input name='email' onChange={changeReview} placeholder='Email Address' className='form-control mb-3' />
            <input name='rating' onChange={changeReview} placeholder='Rating' className='form-control mb-3' />
            <textarea name='review' onChange={changeReview} placeholder='Write Your Review'  className='form-control mb-3'>  </textarea>
            <button className='btn btn-primary'>Submit</button>
          </form>
        </div>

       
      </div>
    </div>
  )
}

export default AddReview
