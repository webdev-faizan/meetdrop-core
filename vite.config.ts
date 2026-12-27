/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import path from 'path';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
// @ts-expect-error TS not supported this plugin
import eslint from 'vite-plugin-eslint';
// import basicSsl from '@vitejs/plugin-basic-ssl';

export default defineConfig({
  // @meetdrop/* are folders inside src/ (published separately via `yarn build:lib`)
  resolve: {
    alias: [
      { find: /^@meetdrop\/core$/, replacement: path.resolve(__dirname, 'src/core') },
      { find: /^@meetdrop\/react-ui$/, replacement: path.resolve(__dirname, 'src/ui') },
      { find: /^@\//, replacement: `${path.resolve(__dirname, 'src')}/` },
    ],
  },

  preview: {
    port: 3000,
  },

  plugins: [
    // basicSsl(),
    react(),
    tsconfigPaths({ projects: ['./tsconfig.json'] }),
    eslint({
      failOnError: false,
    }),
  ],
  server: {
    // https: true,
    // port: 5500,

    hmr: {
      overlay: false,
    },
    host: true,
  },
  build: {
    cssMinify: 'esbuild',
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code === 'CSS_SYNTAX_ERROR') return;
        if (warning.message && warning.message.includes('css-syntax-error')) return;
        warn(warning);
      },
    },
  },
  esbuild: {
    logOverride: { 'css-syntax-error': 'silent' },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
