import './App.css'
import { ScrollTrigger , SplitText } from 'gsap/all'
import  gsap  from 'gsap'
import { Hero, Navbar, Cocktails } from './components';

gsap.registerPlugin(ScrollTrigger,SplitText);

function App() {

  return (
    <main>
      <Navbar/>
      <Hero/>
      <Cocktails/>
    </main>
  )
}

export default App
