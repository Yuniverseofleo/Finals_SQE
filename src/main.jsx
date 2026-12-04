import { describe, it, expect, vi } from "vitest";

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

createRootMock.mockReturnValue({
  render: renderMock
});

describe("Main Entry Point", () => {
  it("should render the React application", async () => {
    document.body.innerHTML = '<div id="root"></div>';

    await import("./main.jsx");

    expect(createRootMock).toHaveBeenCalled();
    expect(renderMock).toHaveBeenCalled();
  });
});
