import "./settings.css";

export const Settings = () => (
  <section className="settings-panel">
    <h1>Settings and data</h1>
    <p>
      This demo stores user details in this browser and uploaded files in this
      browser&apos;s IndexedDB. They are not shared with other devices.
    </p>
    <p>
      Passwords are never stored by this demo. A real user-management system
      needs a secure server for sign-in, authorization, and password handling.
    </p>
  </section>
);
