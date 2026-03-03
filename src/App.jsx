// src/App.jsx
import React from "react";
import UserProfile from "./components/UserProfile";

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <UserProfile
        name="Jane Doe"
        email="jane.doe@example.com"
        photoUrl="https://randomuser.me/api/portraits/men/32.jpg"
      />
    </div>
  );
}