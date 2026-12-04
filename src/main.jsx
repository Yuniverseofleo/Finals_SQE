import { describe, it, expect, vi } from "vitest";

const { mockRender, mockCreateRoot } = vi.hoisted(() => ({
  mockRender: vi.fn(),
  mockCreateRoot: vi.fn()
}));

vi.mock("react-dom/client", () => ({
  createRoot: mockCreateRoot
}));

vi.mock("./App.jsx", () => ({
  default: () => <div>Test App</div>
}));

import { createRoot } from "react-dom/client";

describe("main.jsx", () => {
  it("mounts the React application", async () => {
    document.body.innerHTML = '<div id="root"></div>';

    mockCreateRoot.mockReturnValue({
      render: mockRender
    });

    vi.resetModules();
    await import("./main.jsx");

    expect(createRoot).toHaveBeenCalledWith(
      document.getElementById("root")
    );

    expect(mockRender).toHaveBeenCalled();
  });

  it("throws an error when root is missing", async () => {
    document.body.innerHTML = "";

    vi.resetModules();

    await expect(import("./main.jsx")).rejects.toThrow(
      'Root element with id "root" was not found.'
    );
  });
});
