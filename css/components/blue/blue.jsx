import React from 'react'
import styles from './blue.module.css'
const blue = (prop) => {
  return (
    <div className = {styles.blue}>
      <h1 className='highlight2'>This a Blue color block and fuck off {prop.prop_check}</h1>
    </div>
  )
}

export default blue
