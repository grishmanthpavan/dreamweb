import axios from 'axios'
import React, { useEffect, useState } from 'react'



const ViewHouse = () => {
  const [houses, sethouses] = useState([])
  const [house, sethouse] = useState({})
  const [error, setError] = useState('')

  useEffect(()=>{
    axios.get(`https://dreamlogin-tyxb.onrender.com/house`)
    .then((res)=> sethouses(res.data))
    .catch((err)=>{
      setError(err.meassage)
       console.log(err)
     })
  })

    const deleteHouse = (pid)=>{
      axios.delete(`https://dreamlogin-tyxb.onrender.com/house/${pid}`)
      .then(() => alert('House Deleted'))
      .catch((err)=> console.log(err)
      )
     }

     const getOneRecord = (pid) =>{
      axios.get(`https://dreamlogin-tyxb.onrender.com/house/${pid}`)
      .then((res)=> sethouse(res.data))
      .catch((err)=> console.log(err)
      )
     }
     
     const changeHouse = (e)=>{
      sethouse ({ ...house, [e.target.name]: e.target.value})
     }
     const submithandler = (e) =>{
      e.preventDefault()

      axios.put(`https://dreamlogin-tyxb.onrender.com/house/${house.id}`, house)
      .then(()=> alert ('House updated'))
      .catch((err)=> console.log(err))
     }

  return (
    <div className='container p-5'>
      <h2>houses: {house.length}</h2>
      <table className='table table-bordered'>
      <thead>
        <tr>
          <th> Name</th>
           <th>Location</th>
            <th>Price</th>
              <th>Description</th>
              <th>Action </th>
        </tr>
         {error && <tr><td className='p-5 w-100 text-bg-danger' colSpan={6}>{error}</td></tr>}
      </thead>
      <tbody>
       
       {
        houses.map((house, index)=>{
         return(
           <tr key={index}>
            <td>{house.name} </td>
            <td>{house.location}</td>
            <td>{house.price} </td>
            <td> {house.description} </td>
            <td>
              <button data-bs-target='#update' data-bs-toggle='modal' className='btn btn-primary me-3' onClick={()=> getOneRecord(house.id)} >Edit</button>
              <button className='btn btn-danger' onClick={()=> deleteHouse(house.id)}> Delete </button>
            </td>
          </tr>
         )
        })
       }
      </tbody>
      </table>
      <div className='modal fade' id='update' >
        <div className='modal-dialog'>
          <div className='modal-content'>
            <div className='modal-header'>
              <h5>update House</h5>
            </div>
            <div className='modal-body'>
         <form onSubmit={submithandler}>
            <input name='name' value={house.name} onChange={changeHouse} placeholder='house Name' className='form-control mb-3'/>
             <input name='image' value={house.image}  onChange={changeHouse} placeholder='image path' className='form-control mb-3'/>
             <input name='location' value={house.location} onChange={changeHouse} placeholder='house Location' className='form-control mb-3'/>
              <input type='number' name='price'  value={house.number} onChange={changeHouse} placeholder='house Price' className='form-control mb-3'/>
               <input name='seller' value={house.seller} onChange={changeHouse} placeholder='house Seller' className='form-control mb-3'/>
                 <textarea name='description' value={house.description} onChange={changeHouse} placeholder='house Description' row={5} className='form-control mb-3'/>
                  <input type='submit' data-dismiss='modal' className='form-control mb-3'/>
         </form>  
            </div>
            <div className='modal-footer'></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewHouse