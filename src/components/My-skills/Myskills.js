import "./Myskills.css";
import { v4 as uuidv4 } from "uuid";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { FaBootstrap } from "react-icons/fa";
import { FaGitAlt } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { SiMui } from "react-icons/si";
import { SiRedux } from "react-icons/si";
import { SiTailwindcss } from "react-icons/si";
import { SiTypescript } from "react-icons/si";
import { useState } from "react";

import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";

const skills = [
  {
    id: uuidv4(),
    icon: <FaHtml5 />,
    title: "HTML",
    wid: "95%",
    datatext: "95%",
    type: "frontend",
  },

  {
    id: uuidv4(),
    icon: <FaCss3Alt />,
    title: "CSS3",
    wid: "95%",
    type: "frontend",
    datatext: "95%",
  },
  
  {
    id: uuidv4(),
    icon: <IoLogoJavascript />,
    title: "JavaScript",
    wid: "90%",
    datatext: "90%",
    type: "frontend",
  },

  {
    id: uuidv4(),
    icon: <FaReact />,
    title: "React",
    wid: "90%",
    datatext: "90%",
    type: "frontend",
  },

  {
    id: uuidv4(),
    icon: <FaBootstrap />,
    title: "Bootstrap",
    wid: "95%",
    datatext: "95%",
    type: "libraries",
  },

  {
    id: uuidv4(),
    icon: <SiMui />,
    title: "MUI",
    wid: "85%",
    datatext: "85%",
    type: "libraries",
  },

  {
    id: uuidv4(),
    icon: <FaGithub />,
    title: "GitHub",
    wid: "85%",
    type: "tools",
    datatext: "85%",
  },
  {
    id: uuidv4(),
    icon: <SiRedux />,
    title: "Redux",
    wid: "70%",
    type: "libraries",
    datatext: "70%",
  },

  {
    id: uuidv4(),
    icon: <SiTypescript />,
    title: "TypeScript",
    wid: "80%",
    a: "o",
    datatext: "80%",
    type: "frontend",
  },

  {
    id: uuidv4(),
    icon: <SiTailwindcss />,
    title: "Tailwind",
    wid: "75%",
    datatext: "75%",
    type: "libraries",
  },
];

export default function Myskills({ dark, setdark }) {
  const [list, setlist] = useState("all");

  const skills2 = skills
    .filter((item) => {
      if (list === "all") {
        return true;
      }

      return item.type === list;
    })

    .map((e) => (
      <div
        className="col-5 col-lg-2 text-start position-relative pb-2 skill-item"
        data-text={e.datatext}
        data-aos="fade-up"
        key={e.id}
      >
        <div className="text d-flex ps-3 align-items-end pb-2">
          <span>{e.icon}</span>
          <p className="ps-2 fs-4">{e.title}</p>
        </div>

        <div style={{ height: "5PX", width: "80%" }} className="progress">
          <div
            style={{ "--progress": e.wid }}
            className="progress-bar"
            role="progressbar"
            aria-valuenow={e.wid}
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
      </div>
    ));

  return (
    <div
      data-aos="fade-up"
      className={`my-skills pt-2 pb-2 pb-2 ${dark ? "dark" : "light"}`}
      id="skills"
    >
      
      <h2 className="position-relative text-top">My Skills</h2>
      <p>Technologies I Work With</p>

      <div>
        <ToggleButtonGroup
          className="btn-group"
          value={list}
          exclusive
          onChange={(e, value) => {
            if (value !== null) {
              setlist(value);
            }
          }}
          aria-label="text alignment"
        >
          <ToggleButton value="all">All</ToggleButton>
          <ToggleButton value="frontend">Frontend</ToggleButton>
          <ToggleButton value="libraries">Libraries</ToggleButton>
          <ToggleButton value="tools">Tools</ToggleButton>
        </ToggleButtonGroup>
      </div>
      <div className="container">
        <div className="row justify-content-center gap-1 mt-2">{skills2}</div>
      </div>
    </div>
  );
}
