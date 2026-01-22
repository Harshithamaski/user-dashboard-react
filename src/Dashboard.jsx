import React from "react";
import useAuth from "./useAuth";

const Dashboard = () => {
  const { userName, isLoggedIn } = useAuth();

  return (
    <div>
      <h2>Dashboard</h2>

      {isLoggedIn ? (
        <>
          <p>Welcome, {userName} 👋</p>
          <p>Status: Logged in</p>
        </>
      ) : (
        <>
          <p>Welcome, guest</p>
          <p>Status: Not logged in</p>
        </>
      )}
    </div>
  );
};

export default Dashboard;
