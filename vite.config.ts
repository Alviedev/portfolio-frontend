import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

const PROFILES = {
  gamedev: {
    title: "Alvaro Santana | Game Developer",
    description:
      "Alvaro Santana makes small games in Godot and PICO-8 and co-founded EnControl, Monterrey's game dev community.",
  },
  pro: {
    title: "Alvaro Santana | Software Engineer",
    description:
      "Alvaro Santana is a full-stack software engineer with 5+ years building web applications for clients in the U.S. and Latin America.",
  },
} as const;

// One codebase, two sites. VITE_PROFILE picks which one gets built (default: gamedev).
// Only that profile's folder is reachable from the app, so the other profile's pages,
// data and assets never make it into the bundle.
export default defineConfig(({ mode }) => {
  // loadEnv reads .env.[mode] files and also any VITE_* variable set in the environment
  // (e.g. in the Cloudflare Pages build settings).
  const env = loadEnv(mode, ".");
  const profile = (env.VITE_PROFILE ?? "gamedev") as keyof typeof PROFILES;
  if (!(profile in PROFILES)) {
    throw new Error(`Unknown VITE_PROFILE "${profile}". Use one of: ${Object.keys(PROFILES).join(", ")}`);
  }

  return {
    // Separate dependency caches so `dev` and `dev:pro` can run side by side.
    cacheDir: `node_modules/.vite-${profile}`,
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "profile-html-meta",
        transformIndexHtml: (html) =>
          html
            .replace(/<title>.*?<\/title>/, `<title>${PROFILES[profile].title}</title>`)
            .replace(
              /<meta name="description" content="[^"]*" \/>/,
              `<meta name="description" content="${PROFILES[profile].description}" />`,
            ),
      },
    ],
    resolve: {
      alias: {
        "@profile": `/src/profiles/${profile}/index.tsx`,
      },
    },
  };
});
