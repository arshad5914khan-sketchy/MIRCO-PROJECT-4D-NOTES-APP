import React from 'react'

const App = () => {
  function formhandler(e){
    e.preventDefault()
    console.log("Form submitted")
  }
  return (
    <div>
      <form onSubmit = {(e)=>{
        formhandler(e)
      }}>
        <input type="text" placeholder = "Name"/>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
