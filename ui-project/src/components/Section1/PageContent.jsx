import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'

const PageContent = () => {
  return (
    <div className="flex">
      <Leftcontent />
      <Rightcontent/>
    </div>
  )
}

export default PageContent
