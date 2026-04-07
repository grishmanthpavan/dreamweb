import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const PurchasePage = () => {

  const { id } = useParams(); // product id from URL
  const [house, setHouse] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [isPaid, setIsPaid] = useState(false);

  // Fetch product details
  useEffect(() => {

    if (!id) return;

    axios.get(`https://dreamlogin-tyxb.onrender.com/house/${id}`)
      .then((res) => {
        setHouse(res.data);
      })
      .catch((err) => console.log(err));

  }, [id]);



  const handlePayment = (e) => {
    e.preventDefault();

    // fake payment delay
    setTimeout(() => {
      setIsPaid(true);
    }, 1000);
  };



  if (!house) {
    return <h2 className="text-center mt-5">Loading House...</h2>;
  }



  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow p-4">

            {!isPaid ? (
              <>
                <h3 className="text-center mb-4">Purchase Product</h3>

                <div className="mb-3">
                  <p><strong>House Name:</strong> {house.name}</p>
                  <p><strong>Price:</strong> ₹{house.price}</p>
                </div>


                <form onSubmit={handlePayment}>

                  <label className="form-label">Select Payment Method</label>

                  <select className="form-select mb-3"  value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    <option value="UPI">UPI</option>
                    <option value="NetBanking">Net Banking</option>
                    <option value="CreditCard">Credit Card</option>
                  </select>


                  <button className="btn btn-success w-100">
                    Pay Now
                  </button>

                </form>
              </>
            ) : (
              <div className="text-center mb-3 ">

                <h2 className="text-success">🎉 Payment Successful!</h2>

                <p>Your Dream Home has been booked successfully.</p>

                <p><strong>House:</strong> {house.name}</p>

                <p><strong>Payment Method:</strong> {paymentMethod}</p>

              </div>
            )}

          </div>

        </div>

      </div>
              
              <br/>
    </div>
    

  );
};

export default PurchasePage;