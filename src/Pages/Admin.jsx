import { Link } from "react-router-dom";
import "./admin.css";

const Admin = () => {
  return (
    <>
      <h1>Admin Access</h1>
      <div className="admin-nav">
        <Link to="/admin/uploader" className="admin-link">
          <div className="admin-contaier">
            <p>Upload</p>
          </div>
        </Link>
        <Link to="/admin/editor" className="admin-link">
          <div className="admin-contaier">
            <p>Editor</p>
          </div>
        </Link>
        <Link to="/admin/add" className="admin-link">
          <div className="admin-contaier">
            <p>Admin</p>
          </div>
        </Link>
      </div>
    </>
  );
};

export default Admin;
