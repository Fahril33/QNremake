import { useState } from "react";
import "./floatingNavigation.css";
import { Link } from "react-router-dom";

export const FloatingNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavigation = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className={`floating-navigation ${isOpen ? "open" : "close"}`}>
      <div className={`floating-navigation-content ${isOpen ? "" : "hide"}`}>
        <Link to={"/Home"} className="nav-icons nav-home">
          <img
            src="https://img.icons8.com/?size=100&id=Gc9qmZNN9yFN&format=png&color=000000"
            alt="home"
          />
          <p>Home</p>
        </Link>
        <Link to={"/Notes"} className="nav-icons nav-note">
          <img
            src="https://img.icons8.com/?size=100&id=9fYfwBJNoMpV&format=png&color=000000"
            alt="note"
          />
          <p>Notes</p>
        </Link>
        <Link to={"/Task"} className="nav-icons nav-task">
          <img
            src="https://img.icons8.com/?size=100&id=99263&format=png&color=000000"
            alt="task"
          />
          <span>Task</span>
        </Link>
        <Link to={"/Event"} className="nav-icons nav-event">
          <img
            src="https://img.icons8.com/?size=100&id=H6LtluKL4nwE&format=png&color=000000"
            alt="event"
          />
          <span>Event</span>
        </Link>
      </div>
      <span
        className={`nav-trigger heartbeat-move ${isOpen ? "trigger-open" : "trigger-close"}`}
        onClick={toggleNavigation}
      >
        <img
          src="https://img.icons8.com/?size=100&id=tKKRofV8h9LT&format=png&color=000000"
          alt=""
        />
      </span>
    </div>
  );
};
