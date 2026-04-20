// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
    server: {
        host: "0.0.0.0",
        port: 5173,
        strictPort: true,
        proxy: {
            "/api": {
                target: "http://localhost:3001",
                changeOrigin: true,
            },
        },
        allowedHosts: [
            "actor-chose-liability-yorkshire.trycloudflare.com",
            ".trycloudflare.com",
        ],
    },
    preview: {
        host: "0.0.0.0",
        port: 4173,
        strictPort: true,
        allowedHosts: [
            "actor-chose-liability-yorkshire.trycloudflare.com",
            ".trycloudflare.com",
        ],
    },
    build: {
        target: "esnext",
        sourcemap: false,
        cssCodeSplit: true,
        rollupOptions: {
            treeshake: true,
            output: {
                manualChunks(id) {
                    if (id.includes("node_modules")) {
                        if (id.includes("lucide-react")) return "icons";
                        return "vendor";
                    }
                },
                chunkFileNames: "assets/js/[name]-[hash].js",
                entryFileNames: "assets/js/[name]-[hash].js",
                assetFileNames: ({ name }) => {
                    if (/\.(css)$/.test(name ?? "")) return "assets/css/[name]-[hash][extname]";
                    if (/\.(woff2?|ttf|otf)$/.test(name ?? "")) return "assets/fonts/[name]-[hash][extname]";
                    if (/\.(png|jpe?g|webp|avif|svg|gif)$/.test(name ?? "")) return "assets/img/[name]-[hash][extname]";
                    return "assets/[name]-[hash][extname]";
                },
            },
        },
    },
});
