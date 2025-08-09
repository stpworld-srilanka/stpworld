// src/pages/Home.js
import React from "react";
import { auth } from "../firebase";

export default function Home() {
  const user = auth.currentUser;
  return (
    <div className="p-4">
      <h1>Welcome, {user?.displayName || "Guest"}!</h1>
    </div>
  );
}