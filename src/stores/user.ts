import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UserInfo } from '@/api/types'
import { loginApi, getUserInfoApi, logoutApi } from '@/api/user'
import { ElMessage } from 'element-plus'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>(localStorage.getItem('token') || '')
  const userInfo = ref<UserInfo | null>(null)

  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  const removeToken = () => {
    token.value = ''
    localStorage.removeItem('token')
  }

  const login = async (username: string, password: string) => {
    try {
      const res = await loginApi({ username, password })
      setToken(res.token)
      userInfo.value = res.userInfo
      ElMessage.success('登录成功')
      return true
    } catch (error) {
      return false
    }
  }

  const getUserInfo = async () => {
    try {
      const res = await getUserInfoApi()
      userInfo.value = res
    } catch (error) {
      removeToken()
    }
  }

  const logout = async () => {
    try {
      await logoutApi()
      removeToken()
      userInfo.value = null
      ElMessage.success('退出成功')
    } catch (error) {
      removeToken()
      userInfo.value = null
    }
  }

  return {
    token,
    userInfo,
    setToken,
    removeToken,
    login,
    getUserInfo,
    logout
  }
})
