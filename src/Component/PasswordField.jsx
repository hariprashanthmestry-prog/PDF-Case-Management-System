import { useState } from "react";

export const PasswordField = ({ id, name, value, onChange, required }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="password-field">
      <input
        id={id}
        name={name}
        type={isVisible ? "text" : "password"}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete="new-password"
      />
      <button
        type="button"
        className="password-visibility-button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        aria-pressed={isVisible}
        onClick={() => setIsVisible((visible) => !visible)}
      >
        <i
          className={`bi ${isVisible ? "bi-eye-slash" : "bi-eye"}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
};
