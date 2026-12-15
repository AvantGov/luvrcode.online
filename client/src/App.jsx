// comps 
// import Nav from './components/Nav';
import MediaLink from './components/MediaLink';

// css
import './index.css'

function App() {

  return (
    <div className='w-screen h-screen flex flex-col items-center justify-center bg-[url("/background.JPG")] bg-cover bg-center'>

        <div className='w-full h-full backdrop-blur-sm'>
          <div className='flex flex-col items-center w-full p-20'>
            <img 
              src='./luvrcode_logo_option1_pixels.png'
              className='w-125 animate-pulse' 
            />
          </div>
          <div className='w-full h-auto grid grid-cols-2 gap-y-2'>
            <MediaLink props={{
              url: 'https://google.com',
              name: 'Apple Music',
              image: './icons/svg/applemusic.svg'
            }} />
            <MediaLink props={{
              url: 'https://google.com',
              name: 'Spotify',
              image: './icons/svg/spotify.svg'
            }} />
            <MediaLink props={{
              url: 'https://google.com',
              name: 'SoundCloud',
              image: './icons/svg/soundcloud.svg'
            }} />
            <MediaLink props={{
              url: 'https://google.com',
              name: 'Deezer',
              image: './icons/svg/deezer.svg'
            }} />
            <MediaLink props={{
              url: 'https://google.com',
              name: 'TIDAL',
              image: './icons/svg/tidal.svg'
            }} />
          </div>
        </div>
    </div>
  )
}

export default App
