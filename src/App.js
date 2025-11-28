
import './App.css';
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import Loader from './Admin/Loader';
import Mainfol from "./Admin/Mainfol";

import LoginPage from './Admin/LoginPage';
 
import Dashboard from './Admin/Dashboard';
import Branches from './Admin/Pages/Branches';
import Candidates from './Admin/Pages/Candidates';
 

function App() {
  // Example: check if user is logged in (adjust with your auth logic)
  const isAuthenticated = localStorage.getItem("token"); 

  return (
    <BrowserRouter>
      <Loader />
      <Routes>
        {/* Default: redirect / to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        {isAuthenticated ? (
          <Route path="/" element={<Mainfol />}>
            <Route path="dash" element={<Dashboard />} />
            <Route path="branches" element={<Branches />} />
            <Route path="candidates" element={<Candidates />} />
          </Route>
        ) : null}

        {/* If no route matches → go login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      <Toaster position="top-right" reverseOrder={false} />
    </BrowserRouter>
    
  );
}

export default App;
