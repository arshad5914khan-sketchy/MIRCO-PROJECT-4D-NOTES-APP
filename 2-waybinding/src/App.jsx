import React, { useState } from 'react'

const App = () => {
  const [text, settext] = useState("")
  function formreset(e){
    e.preventDefault()
    console.log('form submitted by',text)
    settext('')
  }
  
  return (
    <div>
      <form onSubmit={(e)=>{
        formreset(e)
      }}>
        <input 
        type="text" 
        placeholder = "Enter the name"
        value = {text}
        onChange={(ele)=>
          settext(ele.target.value)
        }
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
