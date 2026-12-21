import React from 'react'

const Child1 = ({text, setText, }) => {
  return (
    <div>
        <input type='text' placeholder='Enter your name' value = {text} onChange={(e) => setText(e.target.value)} />
        <label htmlFor="name">Name:</label>
    </div>
  )
}

export default Child1