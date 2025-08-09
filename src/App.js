// src/App.js

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components
import Login from './pages/Login';               // MFA login component
import PhoneAuth from './components/PhoneAuth';  // Optional (basic phone auth)
import Home from './components/Home';
import ProfilePage from './pages/ProfilePage';
import ProfileUploader from "./components/ProfileUploader";
import CoverUploader from "./components/CoverUploader";

function App() {
  return (
    <Router>
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">My Profile Page</h1>

        {/* Optional: globally visible uploaders (or move these into profile page if needed) */}
        <ProfileUploader />
        <CoverUploader />

        <Routes>
          <Route path="/" element={<Login />} />  {/* Firebase MFA login */}
          <Route path="/phone" element={<PhoneAuth />} /> {/* Optional phone auth */}
          <Route path="/home" element={<Home />} />
          <Route path="/profile/:uid" element={<ProfilePage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;