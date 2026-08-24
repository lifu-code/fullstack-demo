import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 开发时把 /api 请求代理到后端(4000)，避免跨域，联调更顺
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
});
