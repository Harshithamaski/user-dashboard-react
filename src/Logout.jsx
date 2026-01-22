import React from "react";
import useAuth from "./useAuth";

const Logout = () => {
  const { isLoggedIn, logout } = useAuth();

  if (!isLoggedIn) {
    return null; // hide if not logged in
  }

  return (
    <button onClick={logout}>
      Logout
    </button>
  );
};

export default Logout;
