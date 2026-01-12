import { RouterProvider } from "react-router-dom";
import { router } from "./routes"; // Menggunakan path relatif standar

function App() {
  return (
    // RouterProvider merender rute yang sudah didefinisikan di src/routes/index.tsx
    <RouterProvider router={router} />
  );
}

export default App;
