
import { describe, it, expect, vi } from "vitest";
import { render, cleanup } from "@testing-library/react";

vi.mock("react-dom/client", () => ({
  createRoot: vi.fn(() => ({
    render: vi.fn()
  }))
}));

vi.mock("./App.jsx", () => ({
  default: () => <div>Test Application</div>
}));

import { createRoot } from "react-dom/client";

describe("Main entry point", () => {
  it("renders the application into the root element", async () => {
    document.body.innerHTML = '<div id="root"></div>';

    vi.resetModules();
    await import("./main.jsx");

    expect(createRoot).toHaveBeenCalled();

    const rootInstance = createRoot.mock.results[
      createRoot.mock.results.length - 1
    ].value;

    expect(rootInstance.render).toHaveBeenCalled();
  });
});
