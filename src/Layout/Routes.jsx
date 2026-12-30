// import { createBrowserRouter, Navigate } from "react-router-dom";
// import Userlayout from "./Userlayout";
// import { EditorLayout } from "./EditorLayout";
// import { Dashboard } from "../Pages/Dashboard";
// import { Upload } from "../Pages/Upload";
// import { Download } from "../Pages/Download";
// import Edit from "../Pages/Edit";
// import { Settings } from "../Pages/Settings";
// import { Profile } from "../Pages/Profile";

// const userRoutes = [
//   { index: true, element: <Dashboard /> },
//   { path: "upload", element: <Upload /> },
//   { path: "download", element: <Download /> },
//   { path: "profile", element: <Profile /> },
// ];

// const editorRoutes = [
//   { index: true, element: <Dashboard /> },
//   { path: "download", element: <Download /> },
//   { path: "edit", element: <Edit /> },
//   { path: "settings", element: <Settings /> },
//   { path: "profile", element: <Profile /> },
// ];

// const routes = [
//   { path: "/", element: <Navigate to="/user" replace /> },
//   { path: "/user", element: <Userlayout />, children: userRoutes },
//   { path: "/editor", element: <EditorLayout />, children: editorRoutes },
//   { path: "/admin", element: <AdminLayout />, children: adminRoutes },
// ];

// const router = createBrowserRouter(routes);

// export default router;