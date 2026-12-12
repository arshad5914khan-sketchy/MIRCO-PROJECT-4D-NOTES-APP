
import React, { useState } from 'react'

const App = () => {
  const [array, setarray] = useState([10,20,30])

  function sample1(){
    const samplearray = [...array];
    samplearray[0] = 100;
    samplearray[1] = 200;
    samplearray[2] = 300;
    setarray(samplearray)

  }
  const [obj, setobj] = useState({name:'arshad',age:18})
  function sample2(){
    console.log(obj)
    const obj2 = {...obj}
    obj2.name = "meera";
    obj2.age = "32";
    setobj(obj2)

  }
  return (
    <div>
      <p>{array}</p>
      <h1>my name is {obj.name} and age is {obj.age}</h1>
      <button onClick = {sample1}>Click</button>
      <button onClick = {sample2}>Click for object</button>
    </div>
  )
}

export default App
