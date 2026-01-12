import { AnchorModal } from "../common/anchorModal";
import "./topbar.css";

export const Topbar = () => {
  return (
    <div className="topbar">
      <div className="search">
        <input type="text" placeholder="Find something here..." />
      </div>
      <div className="profile">
        <span>Name Na Uvuvwevwe</span>

        <AnchorModal
          trigger={
            <img
              src="https://img.icons8.com/?size=100&id=85356&format=png&color=000000    "
              alt="logo"
              style={{ width: "30px", height: "30px" }}
            />
          }
        >
          <ul>
            <li>Edit</li>
            <li>Duplicate</li>
            <li>Delete</li>
            <li>Logout</li>
          </ul>
        </AnchorModal>
      </div>
    </div>
  );
};
