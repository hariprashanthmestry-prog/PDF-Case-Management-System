import { useState } from "react";
import { PasswordField } from "../Component/PasswordField";
import { readUsers, writeUsers } from "../utils/userStorage";
import { useStoredUsers } from "../hooks/useStoredUsers";
import { useNavigate } from "react-router-dom";
import "./adminadd.css";
const AdminAdd = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    password: "",
    role: "",
  });
  const { users, setUsers, error: storageError } = useStoredUsers();
  const [editingIndex, setEditingIndex] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const toggleForm = () => {
    setShowForm((prev) => !prev);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const savedUsers = readUsers();
      const userDetails = { ...formData };
      delete userDetails.password;
      const updatedUsers =
        editingIndex === null
          ? [...savedUsers, userDetails]
          : savedUsers.map((user, index) =>
              index === editingIndex ? userDetails : user,
            );
      setUsers(writeUsers(updatedUsers));
    } catch (error) {
      console.error("Unable to save user details to local storage:", error);
      alert("User details could not be saved. Please try again.");
      return;
    }
    setFormData({
      name: "",
      email: "",
      phone: "",
      designation: "",
      password: "",
      role: "",
    });
    setEditingIndex(null);
    setShowForm(false);
    setSaveMessage("User saved. Password is not stored in this browser.");
  };

  const handleReset = () => {
    setSaveMessage("");
    setEditingIndex(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      designation: "",
      password: "",
      role: "",
    });
  };

  const handleEdit = (user, index) => {
    setSaveMessage("");
    setFormData({ ...formData, ...user, password: "" });
    setEditingIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    setSaveMessage("");
    try {
      const savedUsers = readUsers();
      const updatedUsers = savedUsers.filter(
        (_, userIndex) => userIndex !== index,
      );
      setUsers(writeUsers(updatedUsers));
      if (editingIndex === index) {
        setEditingIndex(null);
        setFormData({
          name: "",
          email: "",
          phone: "",
          designation: "",
          password: "",
          role: "",
        });
      } else if (editingIndex !== null && editingIndex > index) {
        setEditingIndex(editingIndex - 1);
      }
    } catch (error) {
      console.error("Unable to delete user details from local storage:", error);
      alert("User details could not be deleted. Please try again.");
    }
  };

  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1);
  };

  return (
    <>
      <h1>Admin Add</h1>
      <button
        type="button"
        className="adminadd-card"
        onClick={toggleForm}
        aria-expanded={showForm}
      >
        <div className="back-navigate">
          <button type="button" onClick={handleBack}>
            Go Back
          </button>
        </div>
        <span>{showForm ? "Close Form" : "Add User"}</span>
      </button>
      {saveMessage && (
        <p className="save-message" role="status">
          {saveMessage}
        </p>
      )}

      {showForm && (
        <form action="" onSubmit={handleSubmit} className="adminadd-form">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone:</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="designation">Designation:</label>
            <input
              type="text"
              id="designation"
              name="designation"
              required
              value={formData.designation}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <PasswordField
              id="password"
              name="password"
              required={editingIndex === null}
              value={formData.password}
              onChange={handleChange}
            />
            <small>Password is not saved in this browser demo.</small>
          </div>
          <div className="form-group">
            <label htmlFor="role">Role:</label>
            <select
              id="role"
              name="role"
              required
              value={formData.role}
              onChange={handleChange}
            >
              <option value="">Select a role</option>
              <option value="user">User</option>
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit">
            {editingIndex === null ? "Submit" : "Update"}
          </button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </form>
      )}
      <div className="adminadd-container">
        {storageError && (
          <p className="storage-error" role="alert">
            {storageError}
          </p>
        )}
        {users.length > 0 && (
          <div className="adminadd-data">
            <h2>User Data</h2>
            {users.map((user, index) => (
              <div className="user-row" key={`${user.email}-${index}`}>
                <span className="user-name">{user.name}</span>
                <div className="user-actions">
                  <button
                    type="button"
                    className="user-action-button edit-user-button"
                    onClick={() => handleEdit(user, index)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="user-action-button delete-user-button"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default AdminAdd;
