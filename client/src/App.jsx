// depends
import { useState } from 'react'

// css
import './index.css'

function App() {

  const [statement, useStatement] = useState();

  const statements = ['love', 'connection', 'softness', 'lushness', 'weightlessness', 'perserverance', 'comfort in solitude', 'the gift of others'];

  const updateStatement = () => {
    let min = 0;
    let max = 7;
    let random = Math.floor(Math.random() * (max - min + 1)) + min;

    useStatement(statements[random]);
  }

  return (
    <div className='w-screen h-screen p-12 flex flex-col items-center justify-center bg-linear-to-r from-purple-400 to-pink-400'>
        <img 
          src='./luvrcode_logo_option1_pixels.png'
          className='w-125 animate-pulse' 
        />
        <p className='font-black text-white animate-pulse'>loading {statement}</p>
    </div>
  )
}

export default App
