import React from "react";
import{useNavigate} from "react-router-dom";
function Dashboard() {
    const navigate=useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Dashboard Page</h1>
      <p>Welcome! You have successfully logged in.</p>
      <button onClick={()=>navigate("/")}
      className="mt-4 textblue-500 underline">Back to home</button>
    </div>
  );
}

export default Dashboard;