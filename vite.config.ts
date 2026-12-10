import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: '/',
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
    sourcemap: false,
    target: 'es2015',
  },
  // gsap/ScrollTrigger وحدة CommonJS: لو بقيت خارجية في حزمة SSR يفشل
  // استيرادها المسمّى على Node 18 فيتوقف التصيير المسبق كله بصمت.
  // ندمجها داخل الحزمة حتى يشتغل التصيير على أي نسخة Node.
  ssr: {
    noExternal: ['gsap', '@gsap/react'],
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
}));
