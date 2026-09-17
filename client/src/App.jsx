// depends
import { useRef } from 'react'

// comps 
import Nav from './components/Nav';

// css
import './index.css'

function App() {

  const statement = useRef('...');

  const statements = ['love', 'connection', 'softness', 'lushness', 'weightlessness', 'perserverance', 'comfort in solitude', 'the gift of others'];

  const updateStatement = () => {
    let min = 0;
    let max = 7;
    let random = Math.floor(Math.random() * (max - min + 1)) + min;

    statement.current = statements[random];
  }

  // doesn't re-render right now and rendering made it weird so gotta figure it out later 
  // setInterval(() => {
  //   updateStatement();
  // },3000)

  return (
    <div className='w-screen h-screen flex flex-col items-center justify-center bg-linear-to-r from-purple-400 to-pink-400'>
        <Nav />


        <div className='flex flex-col items-center'>
          <img 
            src='./luvrcode_logo_option1_pixels.png'
            className='w-125 animate-pulse' 
          />
          <p className='font-black text-white animate-pulse'>loading {statement.current}</p>
        </div>
    </div>
  )
}

export default App
