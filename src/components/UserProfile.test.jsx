import React from "react";
import { render, screen } from "@testing-library/react";
import UserProfile from "./UserProfile";

describe("UserProfile", () => {
  // -------- Normal cases (3) --------
  test("renders title and user info with valid props", () => {
    render(
      <UserProfile
        name="Jane Doe"
        email="jane.doe@example.com"
        photoUrl="https://example.com/user-photo.jpg"
      />
    );

    expect(screen.getByText("User Profile")).toBeInTheDocument();
    expect(screen.getByTestId("user-name")).toHaveTextContent("Jane Doe");
    expect(screen.getByTestId("user-email")).toHaveTextContent("jane.doe@example.com");
  });

  test("creates a mailto link when email is valid", () => {
    render(<UserProfile email="jane.doe@example.com" />);
    const link = screen.getByRole("link", { name: /send email/i });
    expect(link).toHaveAttribute("href", "mailto:jane.doe@example.com");
  });

  test("renders the image with the correct alt text", () => {
    render(<UserProfile photoUrl="https://example.com/photo.jpg" />);
    const img = screen.getByAltText("User Photo");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/photo.jpg");
  });

  // -------- Edge cases (3) --------
  test("shows 'Unknown' when name is empty", () => {
    render(<UserProfile name="   " />);
    expect(screen.getByTestId("user-name")).toHaveTextContent("Unknown");
  });

  test("shows 'Not provided' when email is missing", () => {
    render(<UserProfile email="" />);
    expect(screen.getByTestId("user-email")).toHaveTextContent("Not provided");
  });

  test("disables email action when email is invalid", () => {
    render(<UserProfile email="not-an-email" />);
    // No link should exist
    expect(screen.queryByRole("link", { name: /send email/i })).toBeNull();
    // Disabled label exists
    expect(screen.getByText("Send Email")).toHaveAttribute("aria-disabled", "true");
  });
});