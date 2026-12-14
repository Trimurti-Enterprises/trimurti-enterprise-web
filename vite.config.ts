import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/**
 * Strips the Lovable editor script from production HTML builds while keeping it in dev mode.
 */
function stripDevEditorScriptInProd(): Plugin {
  return {
    name: "strip-dev-editor-script-in-prod",
    apply: "build",
    transformIndexHtml(html) {
      return html.replace(
        /\s*<!--\s*IMPORTANT:[\s\S]*?-->\s*<script[^>]*cdn\.gpteng\.co\/gptengineer\.js[^>]*><\/script>/i,
        ""
      );
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
    stripDevEditorScriptInProd(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
