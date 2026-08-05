import "./Nvbar.css";
import { FaCode } from "react-icons/fa";
import { IoMdSunny } from "react-icons/io";
import { FaMoon } from "react-icons/fa";
import { RiDownload2Line } from "react-icons/ri";
import { FiAlignJustify } from "react-icons/fi";
import { FaHome } from "react-icons/fa";
import { GiSkills } from "react-icons/gi";
import { useState } from "react";

export default function Navbar({ dark, setdark }) {
  const [active, setactive] = useState("home");

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top ${dark ? "dark" : "light"}`}
      >
        <div className="container">
          <a className="navbar-brand " href="#home">
            <h1 className="d-flex align-items-center">
              <span className="icon-logo me-2 mb-2 fs-2">
                <FaCode />
              </span>
              Mamhoud <span className="ps-1">Salama</span>
            </h1>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mine"
            aria-controls="mine"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span>
              <FiAlignJustify className="iconMenuo " />
            </span>
          </button>

          <div className="collapse navbar-collapse text-start" id="mine">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 ">
              <li className="nav-item">
                <a
                  className={`nav-link ${active === "home" ? "active" : ""}`}
                  aria-current="page"
                  href="#home"
                  onClick={() => {
                    setactive("home");
                  }}
                >
                  <span>
                    <FaHome className="mb-1 me-1" />
                  </span>
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link ${active === "about" ? "active" : ""}`}
                  href="#about"
                  onClick={() => {
                    setactive("about");
                  }}
                >
                  About
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link ${active === "skills" ? "active" : ""}`}
                  href="#skills"
                  onClick={() => {
                    setactive("skills");
                  }}
                >
                  <span>
                    <GiSkills className="mb-1 me-1" />
                  </span>
                  Skills
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link ${active === "projects" ? "active" : ""}`}
                  href="#projects"
                  onClick={() => {
                    setactive("projects");
                  }}
                >
                  Projects
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link ${active === "contact" ? "active" : ""}`}
                  href="#contact"
                  onClick={() => {
                    setactive("contact");
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>

            <div className="buttonMode d-lg-flex justify-content-center align-items-center flex-sm-colmun">
              <div
                className="btn-group theme-toggle d-flex justify-content-center"
                role="group"
                aria-label="Basic example"
              >
                <div className="">
                  <button
                    type="button"
                    className={`btn rounded-circle p-2 me-2 ${!dark ? "theme-active" : ""}`}
                    onClick={() => {
                      setdark(false);
                    }}
                  >
                    <IoMdSunny />
                  </button>
                  <button
                    type="button"
                    className={`btn  rounded-circle p-2 ${dark ? "theme-active" : ""}`}
                    onClick={() => {
                      setdark(true);
                    }}
                  >
                    <FaMoon />
                  </button>
                </div>
              </div>
              <a href="/Mahmoud-salama.pdf" download>
                <button
                  type="button"
                  className="btn btnDon btn-primary rounded-pill ms-lg-4"
                >
                  Download CV <RiDownload2Line className="ms-1 mb-1" />
                </button>
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
