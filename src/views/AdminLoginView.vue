<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')
const token = ref('')
const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    if (token.value.trim()) {
      await authStore.loginAdminWithToken(token.value.trim())
    } else {
      await authStore.loginAdminWithBasic(username.value.trim(), password.value)
    }
    router.push({ name: 'admin' })
  } catch {
    errorMessage.value = '登录失败，请检查凭据或 Token'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-screen flex items-center justify-center p-6">
    <div class="w-full max-w-md rounded-lg border bg-card p-6 shadow-sm">
      <h1 class="text-2xl font-semibold">管理端登录</h1>
      <p class="mt-2 text-sm text-muted-foreground">支持 Basic 账号或 API Token。</p>
      <div class="mt-6 space-y-4">
        <label class="block text-sm font-medium">API Token（可选）</label>
        <input
          v-model="token"
          type="text"
          class="w-full rounded-md border bg-background px-3 py-2 text-sm"
          placeholder="Bearer xxxxx 或 raw token"
        />
        <div class="text-xs text-muted-foreground">填写 Token 将忽略账号密码。</div>
        <label class="block text-sm font-medium">用户名</label>
        <input
          v-model="username"
          type="text"
          class="w-full rounded-md border bg-background px-3 py-2 text-sm"
          placeholder="管理员用户名"
        />
        <label class="block text-sm font-medium">密码</label>
        <input
          v-model="password"
          type="password"
          class="w-full rounded-md border bg-background px-3 py-2 text-sm"
          placeholder="管理员密码"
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
