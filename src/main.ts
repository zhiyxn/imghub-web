/*
 * @Author: zhiyixn
 * @Date: 2025-12-26 16:08:49
 * @LastEditors: zhiyixn
 * @LastEditTime: 2025-12-26 16:18:25
 * @FilePath: /zhiyixn-imghub/src/main.ts
 * @Description:
 *
 * Copyright (c) 2025 by zhiyixn, All Rights Reserved.
 */
import { createApp } from 'vue'
import './style.css'
import pinia from './stores'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')
