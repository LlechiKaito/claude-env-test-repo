import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => {
  const config: ReturnType<typeof defineConfig> = {
    plugins: [react()],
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
