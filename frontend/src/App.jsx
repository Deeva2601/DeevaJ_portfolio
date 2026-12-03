import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Education from "./sections/Education";
import WhatIDo from "./sections/WhatIDo";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";

import "./styles/global.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Reveal>
          <Hero />
        </Reveal>

        <Reveal>
          <About />
        </Reveal>

        <Reveal>
          <Education />
        </Reveal>

        <Reveal>
          <WhatIDo />
        </Reveal>

        <Reveal>
          <Skills />
        </Reveal>

        <Reveal>
          <Experience />
        </Reveal>

        <Reveal>
          <Projects />
        </Reveal>

        <Reveal>
          <Certificates />
        </Reveal>

        <Reveal>
          <Contact />
        </Reveal>
      </main>
    </>
  );
}

export default App;