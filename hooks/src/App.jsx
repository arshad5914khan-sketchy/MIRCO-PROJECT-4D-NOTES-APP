import React from 'react'

const App = () => {
  let num = 20;
  function statechange(){
    console.log(num)
    num++;
    console.log(num)
  }
  return (
    <div>
      <h1>this is {num}</h1>
      <button onClick={statechange}>click</button>
    </div>
  )
}

export default App
