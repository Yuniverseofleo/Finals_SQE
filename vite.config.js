
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: "jsdom",
    coverage: {
      provider: "v8",
      reporter: ["text", "html", "lcov"],
      reportsDirectory: "./coverage",
      include: ["src/**/*.{js,jsx}"],
      exclude: [
        "src/main.jsx",
        "src/**/*.test.js",
        "src/**/*.test.jsx",
        "src/**/*.spec.js",
        "src/**/*.spec.jsx",
        "src/**/__tests__/**"
      ]
    }
  }
});
