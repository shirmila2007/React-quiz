import React, { useState } from 'react'
import { Data } from './data';

export default function Sign_in() {
    const [name, setName] = useState("");
  const setUser = Data(state => state.setUser);

  function handleSignin() {
    if (name.trim() !== "") {
      setUser(name);
    }
  }

  return (
    <div className='sign1'>
    <div className='sign'>
      <h1>Signin</h1>
      <input type="text" placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)}/><br/><br/>
      <button onClick={handleSignin}>Start Quiz</button>
    </div>
    </div>
  )
}
