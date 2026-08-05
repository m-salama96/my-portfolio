import "./Projects.css";
import todo from "../../asssets/images/projects-img/todo.png";
import { v4 as uuidv4 } from "uuid";
import { MdTrendingFlat } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { SiJavascript } from "react-icons/si";

const projects = [
  {
    id: uuidv4(),
    img: todo,
    title: "Todo List",
    discription:
      "A task management application with add, edit, delete, and complete features using Local Storage to save user data..",
    skills: ["React", "JavaScript", "Local Storage"],
    icon1: <FaReact />,
    icon2: <SiJavascript />,
    icon3: "",
    link: "https://todo-liste-steel-delta.vercel.app/",
    linkgit: "https://github.com/m-salama96/todo-liste",
  },

  {
    id: uuidv4(),
    img: todo,
    title: "Todo List",
    discription:
      "A task management application with add, edit, delete, and complete features using Local Storage to save user data..",
    skills: ["React", "JavaScript", "Local Storage"],
    icon1: <FaReact />,
    icon2: <SiJavascript />,
    icon3: "",
    link: "https://todo-liste-steel-delta.vercel.app/",
    linkgit: "https://github.com/m-salama96/todo-liste",
  },

  {
    id: uuidv4(),
    img: todo,
    title: "Todo List",
    discription:
      "A task management application with add, edit, delete, and complete features using Local Storage to save user data..",
    skills: ["React", "JavaScript", "Local Storage"],
    icon1: <FaReact />,
    icon2: <SiJavascript />,
    icon3: "",
    link: "https://todo-liste-steel-delta.vercel.app/",
    linkgit: "https://github.com/m-salama96/todo-liste",
  },
];

export default function Projects({ dark, setdark }) {
  const projects2 = projects.map((e) => {
    return (
      <div
        className={`col col-lg-4 col-md-6 col-sm-12 mb-3  ${dark ? "dark" : "light"}`}
        key={e.id}
      >
        <a href={e.link} target="-blank" rel="noopener noreferrer">
          <div className="card">
            <img src={e.img} className="card-img-top" alt="..." />

            <div className="card-body text-start">
              <h5 className="card-title">{e.title}</h5>
              <p className="card-text">{e.discription}</p>

              <div className="skills d-flex">
                <p className="me-2">
                  <span className="pe-1">{e.icon1}</span>
                  {e.skills[0]}
                </p>

                <p className="me-2">
                  <span className="pe-1">{e.icon2}</span>
                  {e.skills[1]}
                </p>

                <p className="me-2">
                  <span className="pe-1">{e.icon3}</span>
                  {e.skills[2]}
                </p>
              </div>

              <a href={e.linkgit} target="_blank" rel="noopener noreferrer">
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
                    className="btn btn-dark rounded-pill btn-git"
                  >
                    <span className="git-btn">
                      <FaGithub className="me-2 mb-1 " />
                    </span>
                    GitHub
                  </button>
                </div>
              </a>
            </div>
          </div>
        </a>
      </div>
    );
  });
  return (
    <div className="projects pt-2 pb-4" id="projects" data-aos="fade-up">
      <h2 className="position-relative text-top">Featured Projects</h2>

      <p>Some of my recent Work</p>

      <div className="container">
        <div className="row justify-content-center">{projects2}</div>
      </div>
    </div>
  );
}
