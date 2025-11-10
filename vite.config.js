import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
    cors: true, // Enable CORS for the dev server
    proxy: {
      '^/api/.*': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        secure: false,
        ws: true,
        rewrite: (path) => path.replace(/^\/api/, ''), // Remove /api prefix when forwarding
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.error('Proxy error:', err);
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            console.log('Proxying request to backend:', req.method, req.url);
            // Add any necessary headers here
            proxyReq.setHeader('x-forwarded-host', 'localhost:5173');
            proxyReq.setHeader('origin', 'http://localhost:5173');
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            // Log response status
            console.log('Backend response:', proxyRes.statusCode, req.url);
            // Ensure CORS headers are set in the response
            proxyRes.headers['access-control-allow-origin'] = 'http://localhost:5173';
            proxyRes.headers['access-control-allow-credentials'] = 'true';
          });
        }
      }
    },
    hmr: {
      overlay: false
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true
  },
  css: {
    postcss: './postcss.config.js'
  }
});
