import PopupModal from "../common/popupModal";
import "./floatingNavigation.css";
import { useState } from "react";
import "./addBtn.css";

export const AddBtn = () => {
  const [open, setOpen] = useState(false);

  const toggleModal = () => {
    setOpen(!open);
    console.log(open);
  };
  return (
    <>
      <PopupModal open={open} toggleModal={toggleModal} />  
      <div className="floating-navigation add-btn">
        <img
          src="https://img.icons8.com/?size=100&id=r4ZoJ0KDic77&format=png&color=000000"
          alt=""
          onClick={toggleModal}
          />
      </div>
    </>
  );
};
