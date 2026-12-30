import { useState } from "react";
import { readUsers } from "../utils/userStorage";

export const useStoredUsers = () => {
  const [userState, setUserState] = useState(() => {
    try {
      return { users: readUsers(), error: "" };
    } catch (error) {
      console.error("Unable to read user details from local storage:", error);
      return {
        users: [],
        error: "Saved user details could not be loaded from this browser.",
      };
    }
  });

  const setUsers = (users) => setUserState({ users, error: "" });

  return { ...userState, setUsers };
};
