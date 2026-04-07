import axios from 'axios'
import React, { useState } from 'react'

const AddHouse = () => {
  const[house, sethouse] = useState({ name:'', location:'', price:'', seller:'', description:''})
  const changeHouse = ((e)=>{
    sethouse({...house, [e.target.name]: e.target.value})
  })
  const submithandler = (e)=>{
   e.preventDefault()
   console.log(house);
   axios.post(`https://dreamlogin-tyxb.onrender.com/house`, house)
       .then(()=> alert('New house added'))
      .catch((err)=>{
        console.log(err);
        
      }
   )
   
   
    
  }
  return (
   <div className='container p-5'>
    <div className='col-lg-6 text-center shadow mx-auto p-5'>
         <h2>Addhouse</h2>
         <form onSubmit={submithandler}>
            <input name='name'  onChange={changeHouse} placeholder='house Name' className='form-control mb-3'/>
             <input name='image'  onChange={changeHouse} placeholder='image path' className='form-control mb-3'/>
             <input name='location' onChange={changeHouse} placeholder='house Location' className='form-control mb-3'/>
              <input type='number' name='price'  onChange={changeHouse} placeholder='house Price' className='form-control mb-3'/>
               <input name='seller' onChange={changeHouse} placeholder='house Seller' className='form-control mb-3'/>
                 <textarea name='description' onChange={changeHouse} placeholder='house Description' row={5} className='form-control mb-3'/>
                  <input type='submit' className='form-control mb-3'/>
         </form>
    </div>
   </div>
  )
}

export default AddHouse