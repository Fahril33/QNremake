import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { Notes } from "../pages/Notes";
import AuthPage from "../pages/auth/authPage";
import { RequireAuth } from "../pages/auth/RequireAuth";
import { GuestOnly } from "../pages/auth/GuestOnly";
import Home from "../pages/Home";
import Task from "../pages/Task";
import Event from "../pages/Event";

export const router = createBrowserRouter([
  {
    element: <RequireAuth />, // 🔐 private routes
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: "home", element: <Home /> },
          { path: "notes", element: <Notes /> },
          { path: "task", element: <Task /> },
          { path: "event", element: <Event /> },
        ],
      },
    ],
  },
  {
    element: <GuestOnly />, // 🚪 guest-only
    children: [
      {
        path: "/auth",
        element: <AuthPage />,
      },
    ],
  },
  {
    path: "*",
    element: <div>Halaman Tidak Ditemukan</div>,
  },
]);
