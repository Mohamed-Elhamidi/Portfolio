import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import BicolorDetails from "./components/BicolorDetails";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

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
  );
}

export default App;
