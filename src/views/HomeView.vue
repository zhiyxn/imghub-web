<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <main class="p-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">ImgHub</h1>
      <button class="rounded-md border px-3 py-1 text-sm" @click="authStore.logoutUser">
        退出
      </button>
    </div>
    <p class="mt-2 text-sm text-muted-foreground">主页占位，后续可替换为上传界面。</p>
  </main>
</template>
