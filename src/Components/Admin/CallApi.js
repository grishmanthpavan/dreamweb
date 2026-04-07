import axios from 'axios'
import React, { useEffect, useState } from 'react'

const useCallApi = (endpoint) => {
    const [data, setData] = useState([])
    useEffect(()=>{
        axios.get(`https://dreamlogin-tyxb.onrender.com/${endpoint}`)
        .then((res)=> setData(res.data))
        .catch((err)=> console.log(err)
        )
    }, [endpoint])
  return data
}

export default useCallApi