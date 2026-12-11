import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

// Builds straight into ../docs (served by GitHub Pages). emptyOutDir is off so the
// existing privacy pages in docs/mimamo and docs/evencheck stay untouched.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {outDir: '../docs', emptyOutDir: false},
});
