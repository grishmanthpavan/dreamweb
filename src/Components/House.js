import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";


const House = () => {
  const[houses, sethouses] = useState([])
  const[category, setCategory] = useState('')
  useEffect(()=>{
    axios.get(`https://dreamlogin-tyxb.onrender.com/house`)
    .then((res=>{
      if(category === '') {
         sethouses(res.data);
      }
      else{
        const filteredData = res.data.filter((p)=> p.category === category)
        sethouses(filteredData)
      }
     
    }))
    .catch((err)=>{
      console.log(err);
      
    })
  })
  return (
    <div className="container my-5">
      <h1 className=" text-center bg-opacity-10 shadow fw-bold p-5 mb-4"> Our Houses </h1>
      
      <div className="row">
        {houses.map((house) => (
          <div className="col-md-4 col-lg-4 mb-4" key={house.id}>
            <div className="card h-100 shadow-sm">
             
              <div className="card-body d-flex flex-column">
                <img src={house.Image} alt="" />
                <h5 className="card-title">{house.name}</h5>
                <p className="card-text text-muted">{house.description}...</p>
           
                <div className="mt-auto d-flex justify-content-between align-items-center">
                   {house.price}/-
               <Link to={`/houseDetails/${house._id}`}>
                  <button className="btn btn-primary   btn-sm">
                    View Details
                  </button>
               </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default House;
