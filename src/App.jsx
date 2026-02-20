import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 


function handleInputChange(e){
  console.log("value till now:", e.target.value);
}
 function handleSubmit(e){
  e.preventDefault();
  alert("form submit krdu kya");
 }


  return (
         <div>
          <form onSubmit={handleSubmit}>
            <input  type='text' onChange={handleInputChange}/>
            <button type='submit'></button>
            </form> 
          {/* <p onMouseOver={handleMouseOver} style={{border:"1px solid black"}
          }>
            i am a para
          </p>
          <button onClick={handleClick}>
             click me
             </button> */}
         </div>
  )   
}

export default App
