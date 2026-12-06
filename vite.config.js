import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/' keeps asset URLs root-absolute, which is what makes deep links such as
// /destinations/kashmir work after a refresh behind CloudFront (a relative base like
// './' would try to load ./assets/* from /destinations/assets/* and fail).
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
          motion: ['motion/react'],
          gsap: ['gsap', 'gsap/ScrollTrigger'],
        },
      },
    },
  },
});
