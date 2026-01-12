import "./notes.css";

export const Notes = () => {
  return (
    <div>
      <div className="notes-items folder-section">
        <div className="notes-heading">
          <span>Folders</span>
          <img
            src="https://img.icons8.com/?size=100&id=120747&format=png&color=000000"
            alt=""
            style={{ width: "20px", height: "20px" }}
          />
        </div>
        <div className="notes-filters">
          <span>Today</span>
          <span>This Week</span>
          <span>This Month</span>
        </div>
        <div className="notes-list">
          <div
            className="notes-card folder-cards"
            style={{ background: "rgba(255, 205, 135, 1)" }}
          >
            <div className="folder-cards-header">
              <img
                src="https://img.icons8.com/?size=100&id=55&format=png&color=000000"
                alt=""
                style={{ width: "30px", height: "30px" }}
              />
              <img
                src="https://img.icons8.com/?size=100&id=85501&format=png&color=000000"
                alt=""
                style={{ width: "25px", height: "25px" }}
              />
            </div>
            <div className="folder-cards-content">
              <span className="folder-name">Folder Name</span>
              <span className="folder-date">2025-12-19</span>
            </div>
          </div>
        </div>
      </div>
      <div className="notes-items notes-section">
        <div className="notes-heading">
          <span>Notes</span>
          <img
            src="https://img.icons8.com/?size=100&id=99926&format=png&color=000000"
            alt=""
            style={{ width: "20px", height: "20px" }}
          />
        </div>
        <div className="notes-filters">
          <span>Today</span>
          <span>This Week</span>
          <span>This Month</span>
        </div>
        <div className="notes-list">
          <div className="notes-card notes-cards">
            <div className="notes-card-header">
              <div className="notes-create-date">
                <span>2025-12-19</span>
              </div>
              <div className="notes-name">
                <span>Notes Name</span>
                <img
                  src="https://img.icons8.com/?size=100&id=86725&format=png&color=000000"
                  alt=""
                  style={{ width: "20px", height: "20px" }}
                />
              </div>
            </div>
            <hr />
            <div className="notes-card-content">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum
                et illo atque dolorum assumenda corrupti eaque libero natus vero
                facilis alias ratione, odit dignissimos eveniet ipsum dolore,
                suscipit quos eum. Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Rerum et illo atque dolorum assumenda corrupti
                eaque libero natus vero facilis alias ratione, odit dignissimos
                eveniet ipsum dolore, suscipit quos eum. Lorem ipsum dolor sit
                amet consectetur adipisicing elit. Rerum et illo atque dolorum
                assumenda corrupti eaque libero natus vero facilis alias ratione,
                odit dignissimos eveniet ipsum dolore, suscipit quos eum.
              </p>
            </div>
            <div className="notes-card-footer">
              <img
                src="https://img.icons8.com/?size=100&id=85570&format=png&color=000000"
                alt=""
                style={{ width: "20px", height: "20px" }}
              />
              <span className="notes-card-due-date">2025-12-19</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
