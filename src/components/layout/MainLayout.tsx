import { Outlet } from "react-router-dom";
import { Topbar } from "./Topbar";
import "./mainlayout.css";
import { AddBtn } from "./addBtn";
import { FloatingNavigation } from "./floatingNavigation";

export const MainLayout = () => {
  return (
    <>
      <div className="app-containers">
        {/* <Navbar /> */}
        <div className="layout-content">
          <Topbar />
          <main className="main-content">
            <Outlet />
            <div className="floating-btn">
              <AddBtn />
              <FloatingNavigation />
            </div>
          </main>
        </div>
      </div>
    </>
  );
};
