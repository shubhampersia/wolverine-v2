import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// Route data is imported straight from the app's own data files so the
// prerender list can never drift out of sync with the site. Adding a new
// blog post, service or industry automatically adds its prerendered page.
import { blogs } from "./src/data/blog-posts";

// Static routes that aren't driven by a data file.
const staticRoutes = [
  "/",
  "/about",
  "/capabilities",
  "/services",
  "/industries",
  "/blogs",
  "/contact",
  "/privacy-policy",
  "/automotive-component-manufacturers",
  "/auto-parts-manufacturers-india",
];

// Blog detail routes. Capability and industry detail pages are intentionally
// not routed or prerendered (their thumbnails are not linked).
const blogRoutes = blogs.map((post) => `/blogs/${post.key}`);

const chromeExecutableCandidates = [
  process.env.PUPPETEER_EXECUTABLE_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  `${process.env.LOCALAPPDATA ?? ""}\\Google\\Chrome\\Application\\chrome.exe`,
];
const chromeExecutablePath = chromeExecutableCandidates.find(
  (candidate): candidate is string => Boolean(candidate && fs.existsSync(candidate)),
);

const prerenderRoutes = [
  ...staticRoutes,
  ...blogRoutes,
];

// https://vitejs.dev/config/
export default defineConfig(async ({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  build: {
    rollupOptions: {
      plugins: mode === "production"
        ? [
            (await import("@prerenderer/rollup-plugin")).default({
              routes: prerenderRoutes,
              renderer: new (await import("@prerenderer/renderer-puppeteer")).default({
                // Prerendering ~30 routes instead of 9, so give Puppeteer a
                // couple of parallel tabs to keep build times reasonable.
                maxConcurrentRoutes: 4,
                renderAfterTime: 500,
                launchOptions: chromeExecutablePath
                  ? {
                      executablePath: chromeExecutablePath,
                      args: ["--no-sandbox", "--disable-gpu"],
                    }
                  : undefined,
              }),
            }),
          ]
        : [],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));