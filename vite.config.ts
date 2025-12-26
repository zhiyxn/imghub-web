/*
 * @Author: zhiyixn
 * @Date: 2025-12-26 16:08:49
 * @LastEditors: zhiyixn
 * @LastEditTime: 2025-12-26 16:16:13
 * @FilePath: /zhiyixn-imghub/vite.config.ts
 * @Description:
 *
 * Copyright (c) 2025 by zhiyixn, All Rights Reserved.
 */
import path from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8080',
        changeOrigin: true,
      },
      '/upload': {
        target: 'http://127.0.0.1:8080',
        changeOrigin: true,
      },
      '/file': {
        target: 'http://127.0.0.1:8080',
        changeOrigin: true,
      },
      '/random': {
        target: 'http://127.0.0.1:8080',
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
