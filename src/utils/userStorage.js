const USERS_STORAGE_KEY = "taxsutraUsers";

const removePasswords = (users) =>
  users.map((user) => {
    if (!user || typeof user !== "object" || Array.isArray(user)) {
      throw new Error("Stored user data contains an invalid entry.");
    }
    const safeUser = { ...user };
    delete safeUser.password;
    return safeUser;
  });

export const readUsers = () => {
  const storedValue = localStorage.getItem(USERS_STORAGE_KEY);
  if (!storedValue) {
    return [];
  }

  const users = JSON.parse(storedValue);
  if (!Array.isArray(users)) {
    throw new Error("Stored user data is not a list.");
  }

  const safeUsers = removePasswords(users);
  if (users.some((user) => Object.hasOwn(user, "password"))) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(safeUsers));
  }
  return safeUsers;
};

export const writeUsers = (users) => {
  const safeUsers = removePasswords(users);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(safeUsers));
  return safeUsers;
};
