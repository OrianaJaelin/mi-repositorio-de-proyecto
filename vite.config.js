import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite config con proxy para evitar CORS en desarrollo.
 *
 * Uso:
 * - Por defecto proxy apunta a http://localhost:3000
 * - Puedes cambiarlo usando la variable de entorno VITE_API_PROXY_TARGET
 *   (ej. export VITE_API_PROXY_TARGET=http://localhost:3000)
 *
 * Nota: el proxy solo funciona en el servidor de desarrollo de Vite.
 * En producción debes servir frontend y API desde el mismo origen
 * o configurar CORS en el backend.
 */

const API_PROXY_TARGET = 'http://localhost:3000';

export default defineConfig(({ command, mode }) => {
  return {
    plugins: [react()],
    server: {
      // Proxy config: redirige peticiones a /api hacia tu backend
      proxy: {
        // Todas las requests que empiecen por /api se redirigen
        '/api': {
          target: API_PROXY_TARGET,
          changeOrigin: true, // modifica el origen del Host a target
          secure: false, // false si el target es http o certificado self-signed
          // rewrite mantiene /api en la ruta; puedes ajustarlo si tu backend usa otro prefijo
          rewrite: (path) => path.replace(/^\/api/, '/api'),
          // opcional: configurar el behavior del proxy (logging, websockets, etc.)
          // configure: (proxy, options) => { /* proxy.on('proxyReq', ...) */ },
        },
      },
      // opcional: si quieres forzar un puerto específico para Vite
      // port: 3001,
    },

    // Si necesitas exponer variables en tiempo de compilación, usa VITE_*
    define: {
      // ejemplo: 'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV)
    },
  };
});