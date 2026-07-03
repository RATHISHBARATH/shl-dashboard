import path from "path";
import { fileURLToPath } from "url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  console.log("NewsData API Key Loaded:", !!env.VITE_NEWSDATA_API_KEY);

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },

    server: {
      proxy: {
        "/api/news": {
          target: "https://newsdata.io",
          changeOrigin: true,
          secure: true,

          rewrite: (path) =>
            path.replace(/^\/api\/news/, "/api/1/latest"),

          configure: (proxy) => {
            proxy.on("proxyReq", (proxyReq, req) => {
              const url = new URL(
                req.url ?? "",
                "https://newsdata.io"
              );

              url.searchParams.set(
                "apikey",
                env.VITE_NEWSDATA_API_KEY
              );

              proxyReq.path =
                "/api/1/latest" +
                url.search;

              console.log(
                "Proxy Request:",
                proxyReq.path
              );
            });

            proxy.on("error", (err) => {
              console.error("NewsData Proxy Error:", err);
            });
          },
        },
      },
    },
  };
});