/*
 * @Author: zhiyixn
 * @Date: 2025-12-26 16:08:49
 * @LastEditors: zhiyixn
 * @LastEditTime: 2025-12-26 16:11:44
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
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
