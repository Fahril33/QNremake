import { Outlet } from "react-router-dom";
import { Topbar } from "./Topbar";
import { Navbar } from "./Navbar";
import "./mainlayout.css";

export const MainLayout = () => {
  return (
    <>
      <div className="app-containers">
        <Navbar />
        <div className="layout-content">
          <Topbar />
          <main className="main-content">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
};
