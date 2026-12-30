import { useState } from "react";
import { readUsers } from "../utils/userStorage";
import "./profile.css";

export const Profile = () => {
  const [profileImage, setProfileImage] = useState(null);
  const [profile] = useState(() => {
    try {
      return readUsers()[0] || null;
    } catch (error) {
      console.error("Unable to read profile details:", error);
      return null;
    }
  });

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setProfileImage(reader.result);
    reader.onerror = () => console.error("Unable to read the selected profile image.");
    reader.readAsDataURL(file);
  };

  return (
    <div className="outer-container">
      <div className="inner-container">
        <div className="profile-container">
          <div className="profile-image">
            <img
              src={profileImage || "/taxsutra-logo.png"}
              alt={profile ? `${profile.name}'s profile` : "Taxsutra logo"}
              id="profile-image"
            />
            <label htmlFor="profile-picture">Profile picture</label>
            <input
              type="file"
              id="profile-picture"
              accept="image/*"
              onChange={handleImageChange}
            />
            {profileImage && (
              <button
                type="button"
                className="delete-button"
                onClick={() => setProfileImage(null)}
              >
                Remove image
              </button>
            )}
          </div>
          <div className="profile-details">
            <h2>{profile?.name || "Profile"}</h2>
            {profile ? (
              <>
                <p>Email: {profile.email}</p>
                <p>Phone: {profile.phone}</p>
                <p>Designation: {profile.designation}</p>
                <p>Role: {profile.role}</p>
              </>
            ) : (
              <p>No user profile is saved in this browser yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
