import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { localDevEmailPlugin } from './scripts/local-dev-mailer.js';

export default defineConfig({
  plugins: [react(), localDevEmailPlugin()],
  server: { host: '0.0.0.0' },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('/react/') || id.includes('/react-dom/') || id.includes('/react-router')) {
            return 'vendor-react';
          }
          if (id.includes('/firebase/') || id.includes('/@firebase/')) {
            return 'vendor-firebase';
          }
          if (id.includes('/gsap/') || id.includes('/lenis/')) {
            return 'vendor-motion';
          }
        }
      }
    }
  }
});
