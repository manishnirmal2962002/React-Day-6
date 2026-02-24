import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { useState } from 'react'

//  const App = () => {
//   const [name,setName] = useState("")
//   function capture(event){
//     setName(event.target.value)
//   }
//   return (
//     <>
//     <h1>Hello:{name} </h1>
//     <input type="text" placeholder='Enter your name' onChange={capture} /> <br /><br />
//     <button>Click me....!!</button>
//     </>
//   )
// }
// export default App

//-----------------------------------------------------------------------------------

// import { useState, useEffect } from 'react'

// const App = () => {
//   const [name, setName] = useState("")
//   const [data, setData] = useState()

//   function capture(event){
//     setName(event.target.value)
//   }
// function fullName(){
//   setData(name)
//   console.log("Manish")
// }
 
//   return (
//     <>
//       <h1>Hello:{data}</h1>

//       <input type="text" placeholder='Enter your name' onChange={capture} />
//       <br /><br />

//       <button onClick={fullName}>Click me</button>
//     </>
//   )
// }

// export default App

//-------------------------------------------------------------------------------------------------------

import { useState, useEffect } from 'react'

const App = () => {
  const [name, setName] = useState("")
  const [data, setData] = useState()

  function capture(event){
    setName(event.target.value)
  }
function fullName(){
  let obj ={
    name
  }
  console.log(obj)
}
 
  return (
    <>
      <h1>Hello:{data}</h1>

      <input type="text" placeholder='Enter your name' onChange={capture} />
      <br /><br />

      <button onClick={fullName}>Click me</button>
    </>
  )
}

export default App