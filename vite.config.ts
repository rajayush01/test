import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // dev only: forwards /api to the .NET backend (dotnet run -> http://localhost:5080)
    proxy: { '/api': 'http://localhost:5080' },
  },
});
