import './App.css'
import { ScrollTrigger , SplitText } from 'gsap/all'
import  gsap  from 'gsap'
import { Hero, Navbar, Cocktails, About, Art } from './components';

gsap.registerPlugin(ScrollTrigger,SplitText);

function App() {

  return (
    <main>
      <Navbar/>
      <Hero/>
      <Cocktails/>
      <About/>
      <Art/>
    </main>
  )
}

export default App
