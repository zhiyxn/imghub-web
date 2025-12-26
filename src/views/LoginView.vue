<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const authCode = ref('')
const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    await authStore.loginUser(authCode.value)
    router.push({ name: 'home' })
  } catch {
    errorMessage.value = '登录失败，请检查认证码'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-screen flex items-center justify-center p-6">
    <div class="w-full max-w-md rounded-lg border bg-card p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">用户登录</h1>
      <p class="mt-2 text-sm text-muted-foreground">输入 authCode 进入上传端。</p>
      <div class="mt-6 space-y-4">
        <label class="block text-sm font-medium">认证码</label>
        <input
          v-model="authCode"
          type="password"
          class="w-full rounded-md border bg-background px-3 py-2 text-sm"
          placeholder="请输入认证码"
        />
        <button
          class="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60"
          :disabled="loading"
          @click="handleLogin"
        >
          {{ loading ? '登录中...' : '登录' }}
        </button>
        <p v-if="errorMessage" class="text-sm text-destructive">{{ errorMessage }}</p>
      </div>
    </div>
  </main>
</template>
