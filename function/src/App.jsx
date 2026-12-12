import React from 'react'

const App = () => {
  function btnclick(){
    console.log("Button has been clicked bitch !!!!!!")
  }
  function inputtwo(event){
    console.log(event.target.value)
  }
  return (
    <div>
    {/* 1 */}
    <div onClick={btnclick}>
      Click
    </div>
    {/* 2 */}
    <button onClick = {function btn(){
      console.log("clicked")
    }}>
      click me!!!
    </button>
    
    {/* 3 */}
    <input onChange = {function (elem){
      console.log(elem.target.value)
    }}
    type="text" placeholder='Enter the name' />

    {/* 4 */}
    <input onChange = {inputtwo}
    type="text" placeholder = "Name"/>

    {/* 5 */}
    <div className='box' onMouseMove={function (event){
      console.log(event.clientX)
    }}>

    </div>
    </div>
    
  )
}

export default App
