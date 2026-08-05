import "./aboutme.css";
import { IoPersonSharp } from "react-icons/io5";
import { RiDownload2Line } from "react-icons/ri";
import { IoLocationSharp } from "react-icons/io5";
import { FaCalendarDays } from "react-icons/fa6";
import { FaGraduationCap } from "react-icons/fa6";
import { FaCode } from "react-icons/fa6";
import { GoDotFill } from "react-icons/go";

export default function AboutMe({ dark, setdark }) {
  return (
    <div
      className={`aboutMe pt-3 pb-3   ${dark ? "dark" : "light"} `}
      data-aos="fade-up"
      id="about"
    >
      <h2 className="position-relative text-top">About Me</h2>

      <p>Get to know me better</p>

      <div className="container">
        <div className="row justify-content-center">
          <div className="colleft col-lg-5 col-md-6 col-sm-12 text-start d-flex mb-2 ">
            <span>
              <IoPersonSharp className="me-3 icon-face" />
            </span>
            <div className="text">
              <h3 className="fs-5">Passionate Front-End Developer</h3>

              <p className="mb-3">
                I love building interactive and responsive web applications that
                solve real problems and provide great user experiences.
              </p>

              <p>
                <span className="me-2">✨</span>Focused on clean and readable
                code
              </p>

              <p>
                <span className="me-2">📚</span>
                Continuous learner
              </p>

              <p>
                <span className="me-2">🎯</span>
                Looking for a Junior Front-End opportunity
              </p>

              <p>
                <span className="me-2">❤️</span>
                Love turning ideas into real projects
              </p>

              <a as="a" href="/Mahmoud-salama.pdf" download>
                <button
                  type="button "
                  className="btn btn-primary rounded-pill mt-2 px-4 "
                >
                  Download CV <RiDownload2Line className="ms-1 mb-1" />
                </button>
              </a>
            </div>
          </div>

          <div className="colright col-lg-7 col-md-6 col-sm-12 ">
            <div className="row rowtop mb-2 ms-1 g-1 ">
              <div className="col">
                <h3>2+</h3>
                <p>Major Projects</p>
              </div>

              <div className="col col-md-6 col-lg-4">
                <h3>10+</h3>
                <p>Mini Projects</p>
              </div>

              <div className="col col-md-6 col-lg-4">
                <h3>6+</h3>
                <p>Technologies</p>
              </div>
            </div>

            <div className="colbtm d-flex mb-2 ms-1 ">
              <div className="colbtmleft ">
                <div className="col d-flex text-start mb-2 ">
                  <span className="me-3 fs-4">
                    <IoLocationSharp />
                  </span>
                  <div className="text">
                    <h4 className="fs-6">Location</h4>
                    <h3 className="fs-6">Egypt</h3>
                  </div>
                </div>

                <div className="col d-flex text-start mb-2 ">
                  <span className="me-3 fs-4">
                    <FaGraduationCap />
                  </span>
                  <div className="text">
                    <h4 className="fs-6">Education</h4>
                    <h3 className="fs-6">Faculty of Law</h3>
                  </div>
                </div>

                <div className="col d-flex text-start mb-2">
                  <span className="me-3 fs-4">
                    <FaCalendarDays />
                  </span>
                  <div className="text">
                    <h4 className="fs-6">Year</h4>
                    <h3 className="fs-6">2016 - 2019</h3>
                  </div>
                </div>
              </div>

              <div className="colbtmright ">
                <div className="col d-flex text-start mb-2">
                  <span className="me-3 fs-4">
                    <FaCode />
                  </span>
                  <div className="text">
                    <h4 className="fs-6">Specialization</h4>
                    <h3 className="fs-6">Front-End Development</h3>
                  </div>
                </div>
                
                <div className="col d-flex text-start mb-2">
                  <span className="me-3 fs-4 open">
                    <GoDotFill />
                  </span>
                  <div className="text">
                    <h4 className="fs-6">Status</h4>
                    <h3 className="fs-6">Open to Work</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
