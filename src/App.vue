<!--
 * @Author: zhiyixn
 * @Date: 2025-12-26 16:08:49
 * @LastEditors: zhiyixn
 * @LastEditTime: 2025-12-26 17:07:04
 * @FilePath: /zhiyixn-imghub/src/App.vue
 * @Description:
 *
 * Copyright (c) 2025 by zhiyixn, All Rights Reserved.
-->
<template>
  <RouterView />
  <Toaster position="top-center" richColors />
</template>

<script lang="ts" setup>
import 'vue-sonner/style.css'
import { Toaster } from '@/components/ui/sonner'
</script>
