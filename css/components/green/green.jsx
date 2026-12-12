import React from 'react'
import styles from './green.module.css'
const green = (prop) => {
  return (
    <div className = {styles.green}>
      <h1 className = "highlight1">This is a Green bar {prop.prop_check}</h1>
    </div>
  )
}

export default green
