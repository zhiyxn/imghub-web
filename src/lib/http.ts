import type { AxiosRequestConfig } from 'axios'
import axios from 'axios'

const apiBase = import.meta.env.VITE_API_BASE || ''

const client = axios.create({
  baseURL: apiBase,
  withCredentials: true,
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      // 保留给路由守卫或页面级逻辑处理
    }
    return Promise.reject(error)
  },
)

export function request<T = unknown>(config: AxiosRequestConfig) {
  return client.request<T>(config)
}

export function withAuthCode(config: AxiosRequestConfig) {
  return {
    ...config,
    headers: {
      ...config.headers,
      authCode: getAuthCode(),
    },
  }
}

export function withBasicAuth(config: AxiosRequestConfig, credentials: string) {
  return {
    ...config,
    headers: {
      ...config.headers,
      Authorization: `Basic ${credentials}`,
    },
  }
}

export function withToken(config: AxiosRequestConfig, token: string) {
  return {
    ...config,
    headers: {
      ...config.headers,
      Authorization: token.startsWith('Bearer ') ? token : `Bearer ${token}`,
    },
  }
}

function getAuthCode() {
  const match = document.cookie.match(/(?:^|; )authCode=([^;]*)/)
  return match ? decodeURIComponent(match[1]) : ''
}
