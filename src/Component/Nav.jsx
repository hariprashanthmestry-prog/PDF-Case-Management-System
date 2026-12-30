import { NavLink, useNavigate } from "react-router-dom";
import "./nav.css";

const navigationByRole = {
  user: [
    ["", "Overview", "bi-bar-chart-line-fill"],
    ["/upload", "Upload files", "bi-upload"],
    ["/download", "Download files", "bi-download"],
    ["/profile", "Profile", "bi-person"],
    ["/settings", "Settings", "bi-gear"],
  ],
  editor: [
    ["", "Overview", "bi-bar-chart-line-fill"],
    ["/upload", "Upload files", "bi-upload"],
    ["/download", "Download files", "bi-download"],
    ["/edit", "Edit files", "bi-pencil-square"],
    ["/profile", "Profile", "bi-person"],
    ["/settings", "Settings", "bi-gear"],
  ],
  admin: [
    ["", "Overview", "bi-bar-chart-line-fill"],
    ["/upload", "Upload files", "bi-upload"],
    ["/download", "Download files", "bi-download"],
    ["/edit", "Edit files", "bi-pencil-square"],
    ["/profile", "Profile", "bi-person"],
    ["/settings", "Settings", "bi-gear"],
    ["/admin", "User management", "bi-people"],
  ],
};

const rolePaths = {
  user: "/user",
  editor: "/editor",
  admin: "/admin",
};

export const Nav = ({ role = "user" }) => {
  const navigate = useNavigate();
  const basePath = rolePaths[role];

  return (
    <>
      <header className="logo">
        <img src="/taxsutra-logo.png" alt="Taxsutra" />
        <div className="access">
          <label className="visually-hidden" htmlFor="role-navigation">
            Switch view
          </label>
          <select
            id="role-navigation"
            value={role}
            onChange={(event) => navigate(rolePaths[event.target.value])}
          >
            <option value="user">User View</option>
            <option value="editor">Editor View</option>
            <option value="admin">Admin View</option>
          </select>
        </div>
      </header>

      <nav aria-label="Main navigation">
        <ul>
          {navigationByRole[role].map(([path, label, icon]) => (
            <li key={path || "overview"}>
              <NavLink
                to={`${basePath}${path}`}
                end={!path}
                aria-label={label}
                title={label}
              >
                <i className={`bi ${icon}`} aria-hidden="true" />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};
