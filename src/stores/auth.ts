import { defineStore } from 'pinia'
import { request, withBasicAuth, withToken } from '@/lib/http'

const USER_AUTH_KEY = 'userAuthCode'
const ADMIN_CREDENTIALS_KEY = 'adminCredentials'
const API_TOKEN_KEY = 'apiToken'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    userAuthCode: localStorage.getItem(USER_AUTH_KEY) || '',
    adminCredentials: localStorage.getItem(ADMIN_CREDENTIALS_KEY) || '',
    apiToken: localStorage.getItem(API_TOKEN_KEY) || '',
  }),
  actions: {
    async loginUser(authCode: string) {
      const code = authCode?.trim() || 'unset'
      await request({
        method: 'POST',
        url: '/api/login',
        data: { authCode: code },
      })
      this.setUserAuthCode(code)
      setAuthCookie(code)
    },
    async ensureUserAuth() {
      const code = this.userAuthCode || 'unset'
      await request({
        method: 'POST',
        url: '/api/login',
        data: { authCode: code },
      })
      if (!this.userAuthCode) {
        this.setUserAuthCode(code)
        setAuthCookie(code)
      }
    },
    async loginAdminWithBasic(username: string, password: string) {
      const credentials = btoa(`${username}:${password}`)
      await request(
        withBasicAuth(
          {
            method: 'GET',
            url: '/api/manage/check',
          },
          credentials,
        ),
      )
      this.setAdminCredentials(credentials)
    },
    async loginAdminWithToken(token: string) {
      await request(
        withToken(
          {
            method: 'GET',
            url: '/api/manage/check',
          },
          token,
        ),
      )
      this.setApiToken(token)
    },
    async ensureAdminAuth() {
      if (this.apiToken) {
        await request(
          withToken(
            {
              method: 'GET',
              url: '/api/manage/check',
            },
            this.apiToken,
          ),
        )
        return
      }
      if (this.adminCredentials) {
        await request(
          withBasicAuth(
            {
              method: 'GET',
              url: '/api/manage/check',
            },
            this.adminCredentials,
          ),
        )
        return
      }
      throw new Error('Missing admin credentials')
    },
    logoutUser() {
      this.setUserAuthCode('')
      setAuthCookie('', -1)
    },
    logoutAdmin() {
      this.setAdminCredentials('')
      this.setApiToken('')
    },
    setUserAuthCode(code: string) {
      this.userAuthCode = code
      localStorage.setItem(USER_AUTH_KEY, code)
    },
    setAdminCredentials(credentials: string) {
      this.adminCredentials = credentials
      localStorage.setItem(ADMIN_CREDENTIALS_KEY, credentials)
    },
    setApiToken(token: string) {
      this.apiToken = token
      localStorage.setItem(API_TOKEN_KEY, token)
    },
  },
})

function setAuthCookie(value: string, maxAgeSeconds = 14 * 24 * 60 * 60) {
  if (maxAgeSeconds < 0) {
    document.cookie = 'authCode=; path=/; max-age=0'
    return
  }
  document.cookie = `authCode=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}`
}
