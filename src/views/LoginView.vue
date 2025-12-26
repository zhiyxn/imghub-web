<!--
 * @Author: zhiyixn
 * @Date: 2025-12-26 16:18:39
 * @LastEditors: zhiyixn
 * @LastEditTime: 2025-12-26 17:05:21
 * @FilePath: /zhiyixn-imghub/src/views/LoginView.vue
 * @Description:
 *
 * Copyright (c) 2025 by zhiyixn, All Rights Reserved.
-->
<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/stores/auth'
import { toast } from 'vue-sonner'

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
    toast.error('登录失败，请检查认证码')
    errorMessage.value = '登录失败，请检查认证码'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-screen flex items-center justify-center p-6">
    <Card class="w-full max-w-md">
      <CardHeader>
        <CardTitle class="text-2xl">用户登录</CardTitle>
        <CardDescription>输入 authCode 进入上传端。</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="space-y-4">
          <div class="space-y-2">
            <Label for="auth-code">认证码</Label>
            <Input id="auth-code" v-model="authCode" type="password" placeholder="请输入认证码" />
          </div>
          <Button class="w-full" :disabled="loading" @click="handleLogin">
            {{ loading ? '登录中...' : '登录' }}
          </Button>
          <p v-if="errorMessage" class="text-sm text-destructive">{{ errorMessage }}</p>
        </div>
      </CardContent>
    </Card>
  </main>
</template>
