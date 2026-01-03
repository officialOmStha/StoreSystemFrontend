import { useState, useEffect } from 'react'
import axios from 'axios'

const Fetch = () => {
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchMsg = async () =>{
            try{
                const res = await axios.get("http://127.0.0.1:8000/api/hello/");
                setMessage(res.data.message)
            }catch(e){
                console.error(e)
            }
        }
        fetchMsg()
    },[])

  return (
    <div>
        <p className='text-2xl text-green-500'>
            {message}
        </p>
    </div>
  )
}

export default Fetch