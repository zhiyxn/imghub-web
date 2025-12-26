/*
 * @Author: zhiyixn
 * @Date: 2025-12-26 16:08:49
 * @LastEditors: zhiyixn
 * @LastEditTime: 2025-12-26 16:56:59
 * @FilePath: /zhiyixn-imghub/vite.config.ts
 * @Description:
 *
 * Copyright (c) 2025 by zhiyixn, All Rights Reserved.
 */
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [vue(), tailwindcss(), AutoImport({ imports: ['vue', 'vue-router', 'pinia'] })],
    server: {
      port: 3000,
      proxy: {
        '/api': {
          target: env.VITE_API_BASE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  }
})
