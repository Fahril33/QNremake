import { Link } from "react-router-dom";
import "./navbar.css";
import { logout } from "../../Auth/authService";

export const Navbar = () => {

   const handleLogout = async () => {
     try {
       await logout();
     } catch (err) {
       console.error("Logout failed", err);
       alert("Failed to logout");
     }
   };

  return (
    <nav className="navbar">
      <div className="logo">
        <img
          src="https://img.icons8.com/?size=100&id=114002&format=png&color=000000"
          alt="logo"
          style={{ width: "30px", height: "30px" }}
        />
        <h4>QuickNotes</h4>
      </div>

      <div className="action">
        <p>+ Add New</p>
        <span className="bulletColor"></span>
        <span className="bulletColor"></span>
        <span className="bulletColor"></span>
      </div>

      <div className="navigate">
        <li>
          <Link to="/">Notes</Link>
        </li>
        <li>
          <Link to="/other">Other</Link>
        </li>
      </div>
      <div className="doors">
        <span onClick={handleLogout}>
          Logout
        </span>
      </div>
    </nav>
  );
};
