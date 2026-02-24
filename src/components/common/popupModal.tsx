import "./popupModal.css";
const PopupModal = ({
  open,
  toggleModal,
}: {
  open: boolean;
  toggleModal: () => void;
}) => {
  return (
    <div className={`popup-modal ${open ? "shown" : "hidden"}`}>
      <div className="modal-header">
        <h5>Add New</h5>
        <img
          src="https://img.icons8.com/?size=100&id=114052&format=png&color=000000"
          alt=""
          onClick={toggleModal}
          style={{ width: "18px", height: "18px", cursor: "pointer" }}
        />
      </div>
      <div className="modal-content">
        <div className="radio-inputs">
          <label className="radio">
            <input type="radio" name="radio" defaultChecked />
            <span className="name">
              <span className="pre-name"></span>
              <span className="pos-name"></span>
              <span> Note </span>
            </span>
            <div className="content">
              <div>
                <form>
                  <input
                    type="text"
                    value=""
                    onChange={(e) => console.log(e.target.value)}
                    placeholder="Enter your name"
                  />
                </form>
              </div>
            </div>
          </label>
          <label className="radio">
            <input type="radio" name="radio" />
            <span className="name">
              <span className="pre-name"></span>
              <span className="pos-name"></span>
              <span> Group </span>
            </span>
            <div className="content">
              <div>
                <div>And content</div>
              </div>
            </div>
          </label>
        </div>
      </div>
      <div className="modal-footer">
        <button>Reset</button>
        <button>Save</button>
      </div>
    </div>
  );
};

export default PopupModal;
