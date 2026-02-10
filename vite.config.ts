import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Define process.env.API_KEY to prevent "process is not defined" error in browser
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY),
  },
});