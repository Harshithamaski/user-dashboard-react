import React, { useState } from "react";
import useAuth from "./useAuth";

const Login = () => {
  const { login, isLoggedIn } = useAuth();
  const [nameInput, setNameInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    login(nameInput.trim());
    setNameInput("");
  };

  if (isLoggedIn) {
    return <p>You are already logged in.</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Login</h3>
      <input
        type="text"
        placeholder="Enter your name"
        value={nameInput}
        onChange={(e) => setNameInput(e.target.value)}
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
