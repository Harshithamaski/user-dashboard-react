import { useContext } from "react";
import { UserContext } from "./UserContext";

// Custom hook to reuse auth-related logic
const useAuth = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useAuth must be used within a UserProvider");
  }

  // context has: userName, isLoggedIn, login, logout
  return context;
};

export default useAuth;
