import { BrowserRouter, Routes, Route } from "react-router-dom";
import Registration from "./registration/Registration";
import Login from "./registration/login/Login";
import Dashboard from "./registration/dashboard/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;