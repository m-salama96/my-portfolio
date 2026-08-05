import "./Hero.css";
import { MdWavingHand } from "react-icons/md";
import { FaReact } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { SiMui } from "react-icons/si";
import { FaBootstrap } from "react-icons/fa";
import { MdTrendingFlat } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import heroimg from "../../asssets/images/hero-img/imgblak.png";
import heroimg2 from "../../asssets/images/hero-img/imgwhite.png";
import { ReactTyped } from "react-typed";

export default function Hero({ dark, setdark }) {
  return (
    <div className={`hero ${dark ? "dark" : "light"}`} id="home">
      <div className="container-fluid ">
        <div className="row align-items-center">
          <div className="col col-lg-5 col-md-6 col-sm-12 text-start">
            <p>
              <span>
                <MdWavingHand className="mb-1" />
              </span>
              Welcome to my Portfolio
            </p>

            <h2>Hi, I'm</h2>

            <h2>Mahmoud Salama</h2>

            <p>
              <ReactTyped
                strings={[
                  "Frontend Developer",
                  "React Developer",
                  "UI Designer",
                ]}
                typeSpeed={50}
                backSpeed={30}
                loop
              />
            </p>

            <p>
              I build modern, responsive, and user-friendly web applications
              using React, JavaScript, Bootstrap, and modern front-end
              technologies. Passionate about creating clean, efficient, and
              engaging user experiences.
            </p>

            <div className="skills-icon">
              <span>
                <FaReact className="mb-1 me-2 icon1" />
                React
              </span>
              <span>
                <FaJs className="mb-1 me-2  icon2" />
                JavaScript
              </span>
              <span>
                <SiMui className="mb-1 me-2  icon3" />
                MUI
              </span>
              <span>
                <FaBootstrap className="mb-1 me-2  icon4" />
                Bootstrap
              </span>
            </div>

            <a
              href="https://github.com/m-salama96"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                className="btn-group mb-4"
                role="group"
                aria-label="Basic mixed styles example"
              >
                <button
                  type="button"
                  className="btn btn-primary rounded-pill me-3 pb-2 btn-view "
                >
                  View my Projects
                  <span>
                    <MdTrendingFlat className="ms-2" />
                  </span>
                </button>

                <button
                  type="button"
                  className="btn btn-dark rounded-pill btn-git "
                >
                  <span className="git-btn">
                    <FaGithub className="me-2 mb-1 " />
                  </span>
                  GitHub
                </button>
              </div>
            </a>

            <div
              className="btn-group2"
              role="group"
              aria-label="Basic mixed styles example"
            >
              <a
                href="https://www.linkedin.com/in/mahmoud-salama-770552426/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button type="button" className="btn btn-danger rounded-pill ">
                  <CiLinkedin />
                </button>
              </a>

              <a
                href="https://github.com/m-salama96"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button type="button" className="btn btn-danger rounded-pill ">
                  <FaGithub />
                </button>
              </a>

              <a
                href="mailto:m.salama1796@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button type="button" className="btn btn-danger rounded-pill">
                  <CgMail />
                </button>
              </a>

              <a
                href="https://wa.me/201069493425"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button type="button" className="btn btn-danger rounded-pill">
                  <FaWhatsapp />
                </button>
              </a>
            </div>
          </div>
          <div className="col col-lg-7 col-md-6 ">
            <img src={heroimg} alt="Hero" className="img-fluid " />

            <img src={heroimg2} alt="Hero" className="img-fluid " />
          </div>
        </div>
      </div>
    </div>
  );
}
