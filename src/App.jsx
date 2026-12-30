import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import { Dashboard } from "./Pages/Dashboard";
import { Upload } from "./Pages/Upload";
import { Download } from "./Pages/Download";
import Edit from "./Pages/Edit";
import { Profile } from "./Pages/Profile";
import { Settings } from "./Pages/Settings";
import Uploader from "./Pages/Uploader";
import Admin from "./Pages/Admin";
import AdminAdd from "./Pages/AdminAdd";
import Userlayout from "./Layout/Userlayout";
import { EditorLayout } from "./Layout/editorLayout";
import { AdminLayout } from "./Layout/AdminLayout";
import Editor from "./Pages/Editor";
function App() {
  return (
    <div className="app-content">
      <Routes>
        <Route path="/" element={<Navigate to="/user" replace />} />
        <Route path="/user" element={<Userlayout />}>
          <Route index element={<Dashboard />} />
          <Route path="upload" element={<Upload />} />
          <Route path="download" element={<Download />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/editor" element={<EditorLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="upload" element={<Upload />} />
          <Route path="download" element={<Download />} />
          <Route path="edit" element={<Edit />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="upload" element={<Upload />} />
          <Route path="download" element={<Download />} />
          <Route path="edit" element={<Edit />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="uploader" element={<Uploader />} />
          <Route path="editor" element={<Editor />} />
          <Route path="admin" element={<Admin />} />
          <Route path="add" element={<AdminAdd />} />
        </Route>
        <Route path="*" element={<Navigate to="/user" replace />} />
      </Routes>
    </div>
  );
}

export default App;
