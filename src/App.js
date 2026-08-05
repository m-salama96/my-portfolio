import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import AboutMe from "./components/About-me/Aboutme";
import Myskills from "./components/My-skills/Myskills";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { useState } from "react";

function App() {
  const [dark, setdark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <div className={`App ${dark ? "dark" : "light"}`}>
      <Navbar dark={dark} setdark={setdark} />
      <Hero dark={dark} setdark={setdark} />
      <AboutMe dark={dark} setdark={setdark} />
      <Myskills dark={dark} setdark={setdark} />
      <Projects dark={dark} setdark={setdark} />
      <Contact dark={dark} setdark={setdark} />
      <Footer dark={dark} setdark={setdark} />
    </div>
  );
}

export default App;
