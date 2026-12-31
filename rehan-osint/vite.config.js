import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` gives a normal static site in dist/.
// `npm run build:single` gives one HTML file that opens by double-clicking.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'single' && viteSingleFile()],
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist' },
}));
