import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';
import { assertNoPublicSecrets, publicEnvPrefix } from './vite.clientEnv';

export default defineConfig(({ mode }) => {
    assertNoPublicSecrets(mode);
    return {
        envPrefix: publicEnvPrefix,
        root: '.', // Build from root so we can access components
        publicDir: 'chrome-extension/public',
        plugins: [tailwindcss(), react()],
        build: {
            outDir: 'dist-extension',
            emptyOutDir: true,
            sourcemap: mode === 'development' ? 'inline' : false,
            chunkSizeWarningLimit: 1000,
            rollupOptions: {
                input: {
                    popup: resolve(__dirname, 'chrome-extension/popup.html'),
                    sidepanel: resolve(__dirname, 'chrome-extension/sidepanel.html'),
                    welcome: resolve(__dirname, 'chrome-extension/welcome.html'),
                    background: resolve(__dirname, 'chrome-extension/background.ts'),
                    content: resolve(__dirname, 'chrome-extension/content.ts')
                },
                output: {
                    manualChunks: {
                        'vendor-react': ['react', 'react-dom'],
                        'vendor-d3': ['d3'],
                        'vendor-icons': ['lucide-react']
                    },
                    entryFileNames: (chunkInfo) => {
                        if (chunkInfo.name === 'background') {
                            return 'background.js';
                        }
                        if (chunkInfo.name === 'content') {
                            return 'content.js';
                        }
                        return 'assets/[name]-[hash].js';
                    }
                }
            }
        },
        resolve: {
            alias: {
                '@': resolve(__dirname, '.')
            }
        }
    };
});
