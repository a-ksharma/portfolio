import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Navbar } from "../components/navbar";
import { ThemeToggle } from "../components/theme-toggle";
import { Projects } from "../components/sections/projects";
import { Contact } from "../components/sections/contact";

// Mock next-themes to prevent resolution errors during test runs
jest.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: "dark",
    setTheme: jest.fn(),
  }),
}));

describe("Portfolio Base Components Render Tests", () => {
  it("renders the navigation bar and developer brand logo", () => {
    render(<Navbar />);
    expect(screen.getByText(/aks/i)).toBeInTheDocument();
  });

  it("renders the theme toggle control button", () => {
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: /toggle theme/i })).toBeInTheDocument();
  });

  it("renders the projects list with correct data bindings", () => {
    render(<Projects />);
    expect(screen.getByText(/Grid Pulse/i)).toBeInTheDocument();
    expect(screen.getByText(/Ledger Flow/i)).toBeInTheDocument();
  });

  it("renders the contact form controls and custom fields", () => {
    render(<Contact />);
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/message/i)).toBeInTheDocument();
  });
});
