import './App.css'
import { ScrollTrigger , SplitText } from 'gsap/all'
import  gsap  from 'gsap'
import { Hero , Navbar } from './components';

gsap.registerPlugin(ScrollTrigger,SplitText);

function App() {

  return (
    <main>
      <Navbar/>
      <Hero/>
      <div className='h-dvh'></div>
    </main>
  )
}

export default App
