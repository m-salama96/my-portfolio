import "./Contact.css";
import { FaCode, FaGit } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { HiOutlinePaintBrush } from "react-icons/hi2";
import { CgMail } from "react-icons/cg";
import { FaSquareGithub } from "react-icons/fa6";
import { IoIosSend } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { PiLinkedinLogoFill } from "react-icons/pi";
import { TbApi } from "react-icons/tb";
import { v4 as uuidv4 } from "uuid";
import { use, useState } from "react";
import emailjs from "@emailjs/browser";
import { useRef } from "react";

const Contact1 = [
  {
    id: uuidv4(),
    icon: <FaCode />,
    title: "Responsive Websites",
    discription: "Build modern and responsive websites for all devices",
  },
  {
    id: uuidv4(),
    icon: <FaReact />,
    title: "React Applications",
    discription: "Develop dynamic SPAs using React ecosystem",
  },
  {
    id: uuidv4(),
    icon: <HiOutlinePaintBrush />,
    title: "UI Implementation",
    discription: "Convert designs to clean and pixel-perfect code",
  },
  {
    id: uuidv4(),
    icon: <TbApi />,
    title: "API Integration",
    discription: "Integrate and work with RESTful APIs",
  },
];

export default function Contact({ dark, setdark }) {
  const [fromData, setfromData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handelChange = (e) => {
    setfromData({ ...fromData, [e.target.name]: e.target.value });
  };

  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    setfromData({
      name: "",
      email: "",
      message: "",
    });

    emailjs.sendForm(
      "service_ol16hhp",
      "template_11vwr3n",
      form.current,
      "XKR8Jq4uKKFMcxK4h",
    );
  };

  const Contact2 = Contact1.map((e) => {
    return (
      <div
        className="col1 col-lg-2 col-md-5 col-sm-12 d-flex text-start me-1 mt-1 "
        key={e.id}
      >
        <span className="me-2 pb-2">{e.icon}</span>

        <div className="text">
          <h4>{e.title}</h4>
          <p>{e.discription}</p>
        </div>
      </div>
    );
  });

  return (
    <div
      className={`contact pt-2 ${dark ? "dark" : "light"}`}
      id="contact"
      data-aos="fade-up"
    >
      <h2 className="position-relative mb-3 text-top ">What I Can Do</h2>
      <div className="container mb-1">
        <div className="row justify-content-center gap-1 mb-3">{Contact2}</div>
      </div>
      <div className="contactlast mx-4">
        <span className="iconcod1 fs-1 d-none d-lg-block d-md-block">
          <FaCode />
        </span>

        <span className="iconcod2 fs-1 d-none d-lg-block d-md-block">
          <FaCode />
        </span>

        <span className="iconcod3 fs-3 d-none d-lg-block d-md-block">
          <FaCode />
        </span>

        <span className="iconcod4 fs-1 d-none d-lg-block d-md-block">
          <FaReact />
        </span>

        <div className="container  ">
          <div className="row pt-2 ">
            <div className="col2 col-lg-7 col-md-5 col-sm-12 text-start mb-2 ">
              <div className="box1">
                <h3>Let's Work Together</h3>
                <p className="pp">
                  I'm always excited to work on new projects and collaborate
                  with amazing people. Whether you have an idea, a business, or
                  just want to say hello, feel free to get in touch.
                </p>

                <div className="icon d-lg-flex ">
                  <a
                    href="mailto:m.salama1796@gmail.com"
                    target="_blank"
                    className="d-flex"
                    rel="noopener noreferrer"
                  >
                    <span className="me-2">
                      <CgMail />
                    </span>
                    <div className="text">
                      <h4>Email</h4>
                      <p>m.salama1796@gmail.com</p>
                    </div>
                  </a>
                  <a href="tel:+201069493425" className="d-flex">
                    <span className="me-2">
                      <FaPhoneAlt />
                    </span>
                    <div className="text">
                      <h4>Phone</h4>
                      <p>+2010 694 93425</p>
                    </div>
                  </a>
                  <a
                    href="https://github.com/m-salama96"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex"
                  >
                    <span className="me-2">
                      <FaSquareGithub />
                    </span>

                    <div className="text">
                      <h4>GitHub</h4>
                      <p>github.com/m-salama96</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="col2 col-lg-5 col-md-7 col-sm-12 text-start mb-2">
              <div className="box2">
                <form
                  onSubmit={handleSubmit}
                  ref={form}
                  className=" d-flex flex-column"
                >
                  <div className="input1 d-flex gap-1">
                    <input
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      value={fromData.name}
                      onChange={handelChange}
                      required
                    />

                    <input
                      name="email"
                      value={fromData.email}
                      onChange={handelChange}
                      type="email"
                      placeholder="Your Email"
                      required
                    />
                  </div>
                  
                  <textarea
                    name="message"
                    className="mb-2"
                    placeholder="Your message..."
                    value={fromData.message}
                    onChange={handelChange}
                    required
                  ></textarea>
                  <button
                    type="submit"
                    onChange={handleSubmit}
                    className="btn btn-primary rounded-pill px-5 pb-2 pt-1"
                  >
                    <span className="pe-1 fs-5">
                      <IoIosSend />
                    </span>
                    Send message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
