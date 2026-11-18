import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import BicolorDetails from "./components/BicolorDetails";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div className={darkMode ? "dark" : ""}>
    <BrowserRouter>
     <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <Routes>
        <Route
          path="/"
          element={
            <main>
              <Hero />
              <Skills />
              <Projects />
              <About />
              <Contact />
              <Footer />
            </main>
          }
        />

        <Route path="/projects/bicolor" element={<BicolorDetails />} />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;
