import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Services from "./components/Services";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
  <>
  <div className="scroll-progress" id="scrollProgress"></div>

  <div className="background-glow"></div>
  <div className="background-glow-two"></div>

  <Header />

  <main>
  <Hero />
  <About />
  <Skills />
  <Projects />
  <Services />
  <CTA />
  <Contact />
  </main>

  <Footer />
  </>
  );
}

export default App;