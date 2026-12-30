/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
    plugins: [react(), tailwindcss()],
    build: {
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules/three/'))
                        return 'three-core';
                    if (id.includes('@react-three') || id.includes('three-stdlib'))
                        return 'r3f-drei';
                    if (id.includes('gsap'))
                        return 'gsap-vendor';
                },
            },
        },
        chunkSizeWarningLimit: 1200,
    },
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./src/test/setup.ts'],
    },
});
