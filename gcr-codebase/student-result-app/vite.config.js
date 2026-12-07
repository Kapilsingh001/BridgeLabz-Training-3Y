import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration
// The extra esbuild settings let us write JSX inside .js files too
// (so src/index.js can use JSX, matching the required folder structure).
export default defineConfig({
    plugins: [react({ include: /\.(js|jsx)$/ })],
    esbuild: {
        loader: "jsx",
        include: /src\/.*\.jsx?$/,
        exclude: []
    },
    optimizeDeps: {
        esbuildOptions: {
            loader: { ".js": "jsx" }
        }
    },
    server: {
        port: 3000,
        open: true
    }
});
