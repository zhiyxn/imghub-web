<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
  <main class="p-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">管理后台</h1>
      <button class="rounded-md border px-3 py-1 text-sm" @click="authStore.logoutAdmin">
        退出
      </button>
    </div>
    <p class="mt-2 text-sm text-muted-foreground">管理页占位，后续接入真实接口。</p>
  </main>
</template>
