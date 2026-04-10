import React from 'react'
import axios from 'axios'
import Axios from '../Utils/axios'
const App = () => {
  return (
    <div>
      <button onClick={
        async () => {
          try {
            const response = await Axios.get("/api")
            // const response = await axios.get('http://localhost:3000/api', {
            //   withCredentials: true
            // });
            console.log(response);
          } catch (error) {
            console.error('Error fetching data:', error);
          }
        }
      }>Fetch Data</button>
    </div>
  )
}

export default App
