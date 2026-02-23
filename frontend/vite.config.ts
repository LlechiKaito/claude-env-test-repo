import { resolve } from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => {
  const config = {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": resolve(__dirname, "src"),
      },
    },
  };

  if (command === "serve") {
    const apiUrl = process.env.VITE_API_URL;
    if (!apiUrl) {
      throw new Error("VITE_API_URL is not set");
    }

    return {
      ...config,
      server: {
        host: true,
        port: 5173,
        allowedHosts: true,
        proxy: {
          "/api": {
            target: apiUrl,
            changeOrigin: true,
          },
        },
      },
    };
  }

  return config;
});
