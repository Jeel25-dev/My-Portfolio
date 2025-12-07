
import styles from './App.module.css'
import { Navbar } from './components/Navbar/Navbar'
import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { Experience } from "./components/Experience/Experience";
import { Projects } from "./components/Projects/Projects";
import { Contact } from "./components/Contact/Contact";
import FloatingButton from './components/FloatingButton';

function App() {


  return (
    <div className={styles.App}>
      <Navbar />
      <Hero></Hero>
      <About></About>
      <Experience></Experience>
      <Projects></Projects>
      <Contact></Contact>
      <FloatingButton />
    </div>
  )
}

export default App
