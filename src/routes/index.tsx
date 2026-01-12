import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { Other } from "../pages/Other";
import { Notes } from "../pages/Notes";
import AuthPage from "../pages/auth/authPage";
import { RequireAuth } from "../pages/auth/RequireAuth";
import { GuestOnly } from "../pages/auth/GuestOnly";

export const router = createBrowserRouter([
  {
    element: <RequireAuth />, // 🔐 private routes
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          { index: true, element: <Notes /> },
          { path: "notes", element: <Notes /> },
          { path: "other", element: <Other /> },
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
