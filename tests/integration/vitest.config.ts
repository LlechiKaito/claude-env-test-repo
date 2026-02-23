import { defineConfig } from "vitest/config";
import path from "path";

const backendSrc = path.resolve(__dirname, "../../backend/src");

export default defineConfig({
  test: {
    root: path.resolve(__dirname, "../.."),
    include: ["tests/integration/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@domain": path.join(backendSrc, "domain"),
      "@application": path.join(backendSrc, "application"),
      "@infrastructure": path.join(backendSrc, "infrastructure"),
      "@presentation": path.join(backendSrc, "presentation"),
      "@container": path.join(backendSrc, "container"),
      "@config": path.join(backendSrc, "config"),
      "@constants": path.join(backendSrc, "constants"),
    },
  },
});
