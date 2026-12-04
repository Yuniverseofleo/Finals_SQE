import { describe, it, expect, vi, beforeEach } from "vitest";

const { renderMock, createRootMock } = vi.hoisted(() => ({
  renderMock: vi.fn(),
  createRootMock: vi.fn()
}));

vi.mock("react-dom/client", () => ({
  createRoot: createRootMock
}));

vi.mock("./App.jsx", () => ({
  default: () => null
}));

describe("Main Entry Point", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.clearAllMocks();

    createRootMock.mockReturnValue({
      render: renderMock
    });

    document.body.innerHTML = '<div id="root"></div>';
  });

  it("should render the App component", async () => {
    await import("./main.jsx");

    expect(createRootMock).toHaveBeenCalled();
    expect(renderMock).toHaveBeenCalled();
  });
});
