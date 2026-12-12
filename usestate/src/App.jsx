import React, { useState } from 'react'

const App = () => {
  // This is traditional method and we need to use hooks for displaying the state change on webpage  
  // let s = 20
  // function statechange(){
  //   console.log(s)
  //   s++;
  //   console.log(s)
  // }

  const [num, setnum] = useState(30)
  const [name, setname] = useState()
  const [array, setarray] = useState()
  function statechange1(){
    setnum(50);
    setname("KHAN")
    setarray([78])
  }

  const [value, setvalue] = useState(0)
  function inccounter(){
    setvalue(value+1)
    console.log(value)
  }
  function deccounter(){
    setvalue(value-1)
    console.log(value)
  }
  function reset(){
    setvalue(value*0)
    console.log(value)
  }

  return (
    <div>
      {/* <h1>THE NEW VALUE:{num} <br /> <i>MY NAME IS :{name}</i> <br /> <i>MY MARKS IN ENGLISH, MATHS AND ECONOMICS : {array}</i></h1>
      <button onClick = {statechange1}>Click</button> */}
      <div className = "display">{value}</div>
      <div className='buttons'>
        <button onClick={inccounter}>Increase</button>
        <button onClick={reset}>Zero</button>
        <button onClick={deccounter}>Decrease</button>
      </div>
    </div>
  )
}

export default App
