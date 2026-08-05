import "./Footer.css";
import { FaHeart, FaGithub, FaWhatsapp } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

export default function Footer({ dark, setdark }) {
  return (
    <footer className="footer py-3">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-3 col-md-3 d-none d-md-block"></div>

          <div
            className={`col-lg-6 col-md-6 col-12 text-center ${dark ? "dark" : "light"} `}
          >
            <p className="footer-text mb-0">
              Mahmoud Salama © {new Date().getFullYear()} &nbsp;|&nbsp; Made
              with React + MUI
              <FaHeart className="heart-icon ms-1" />
            </p>
          </div>

          <div className="col-lg-3 col-md-3 col-12 text-lg-end ">
            <div className="social-icons justify-content-center justify-content-md-end ">
              <a
                href="https://github.com/m-salama96"
                target="_blank"
                rel="noopener noreferrer"
                className="me-3 fs-5 "
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/mahmoud-salama-770552426/"
                target="_blank"
                rel="noopener noreferrer"
                className="me-3  fs-5 "
              >
                <CiLinkedin />
              </a>

              <a
                href="https://wa.me/201069493425"
                target="_blank"
                rel="noopener noreferrer"
                className="me-3  fs-5 "
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
