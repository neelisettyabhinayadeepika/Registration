import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const goToDashboard = () => {
    navigate("/dashboard"); 
  };

  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={goToDashboard}>Go to Dashboard</button>
    </div>
  );
}

export default Login;