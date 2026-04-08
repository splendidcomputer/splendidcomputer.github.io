import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ background: '#0d1117', minHeight: '100vh' }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Publications />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
