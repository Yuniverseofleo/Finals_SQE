
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./App.jsx";

describe("App Component", () => {
  beforeEach(() => {
    cleanup();
  });

  it("displays the initial counter value", () => {
    render(<App />);

    const button = screen.getByRole("button");

    expect(button.textContent).toContain("0");
  });

  it("increments the counter when clicked", () => {
    render(<App />);

    const button = screen.getByRole("button");

    fireEvent.click(button);

    expect(button.textContent).toContain("1");
  });

  it("increments the counter multiple times", () => {
    render(<App />);

    const button = screen.getByRole("button");

    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(button.textContent).toContain("3");
  });

  it("displays the application heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Get started" })
    ).toBeTruthy();
  });

  it("displays the documentation section", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Documentation" })
    ).toBeTruthy();

    expect(
      screen.getByText("Your questions, answered")
    ).toBeTruthy();
  });
});
