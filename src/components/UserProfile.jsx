// src/components/UserProfile.jsx
import React from "react";

export default function UserProfile({
  name = "Jane Doe",
  email = "jane.doe@example.com",
  photoUrl = "https://example.com/user-photo.jpg",
  title = "User Profile",
}) {
  const safeName = typeof name === "string" ? name.trim() : "";
  const safeEmail = typeof email === "string" ? email.trim() : "";
  const safePhotoUrl = typeof photoUrl === "string" ? photoUrl.trim() : "";

  const hasName = safeName.length > 0;
  const hasEmail = safeEmail.length > 0;
  const isValidEmail = hasEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(safeEmail);

  return (
    <div className="profile-card" data-testid="profile-card">
      <h2>{title}</h2>

      <img
        src={safePhotoUrl || "https://via.placeholder.com/160?text=User+Photo"}
        alt="User Photo"
        className="photo"
      />

      <p>
        Name: <span data-testid="user-name">{hasName ? safeName : "Unknown"}</span>
      </p>

      <p>
        Email: <span data-testid="user-email">{hasEmail ? safeEmail : "Not provided"}</span>
      </p>

      {isValidEmail ? (
        <a href={`mailto:${safeEmail}`}>Send Email</a>
      ) : (
        <span aria-disabled="true">Send Email</span>
      )}
    </div>
  );
}