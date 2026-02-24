import { AnchorModal } from "../common/anchorModal";
import "./topbar.css";

export const Topbar = () => {
  return (
    <div className="topbar">
      {/* <div className="navbar-trigger">
        <span></span>
        <span></span>
        <span></span>
      </div> */}
      <div className="notes-heading">
        <span>Notes</span>
        {/* <img
          src="https://img.icons8.com/?size=100&id=99926&format=png&color=000000"
          alt=""
          style={{ width: "20px", height: "20px" }}
        /> */}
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
