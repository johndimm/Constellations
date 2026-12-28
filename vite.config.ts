import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { assertNoPublicSecrets, publicEnvPrefix } from './vite.clientEnv';

export default defineConfig(({ mode }) => {
  assertNoPublicSecrets(mode);
  return {
    envPrefix: publicEnvPrefix,
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [tailwindcss(), react()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom'],
            'vendor-d3': ['d3'],
            'vendor-icons': ['lucide-react']
          }
        }
      },
      chunkSizeWarningLimit: 1000
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
        '@johndimm/constellations': path.resolve(__dirname, '.'),
      }
    }
  };
});
