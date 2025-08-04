import { createBrowserRouter } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import HomePage from "./pages/HomePage";
import Chapters from "./pages/Chapters";
import Sections from "./pages/Sections";
import Layout from "./pages/Layout";
import ErrorPage from "./pages/ErrorPage";
import ProtectedRoute from "./components/ProtectedRoutes";



const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute />, // 🔐 only allow access if logged in
    children: [
      {
        path: "/",
        element: <Layout />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "/chapitres/:titre_id", element: <Chapters /> },
          { path: "/sections/:chapitre_id", element: <Sections /> },
        ],
      },
    ],
    errorElement: <ErrorPage />
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
]);

export default router;