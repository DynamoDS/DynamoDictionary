import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

// The source uses JSX in .js files (Create React App convention).
// Compile those files as JSX before Vite's own transform sees them.
const jsxInJs = {
  name: "jsx-in-js",
  enforce: "pre",
  async transform(code, id) {
    if (!/[\\/]src[\\/].*\.js$/.test(id)) return null;
    return transformWithOxc(code, id, {
      lang: "jsx",
      jsx: { runtime: "automatic" },
    });
  },
};

export default defineConfig({
  base: "/",
  plugins: [jsxInJs, react()],
  build: {
    // Keep CRA's output layout: cicdresources Build.ps1 reads build/index.html
    // and rewrites '/static/' to '/2/static/'.
    outDir: "build",
    assetsDir: "static",
  },
  server: {
    port: 3000,
    open: true,
  },
});
