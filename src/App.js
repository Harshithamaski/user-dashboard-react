import Dashboard from "./Dashboard";
import Login from "./login";
import Logout from "./Logout";
import React from "react";   // Import at the top
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>User Dashboard</h1>
      <Login />
      <Logout />
      <Dashboard />
    </div>
  );
}



export default App;
