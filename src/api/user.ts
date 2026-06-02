import request from '@/utils/request'
import type { LoginParams, LoginResponse, UserInfo } from './types'

export const loginApi = (data: LoginParams) => {
  return request<LoginResponse>({
    url: '/user/login',
    method: 'post',
    data
  })
}

export const getUserInfoApi = () => {
  return request<UserInfo>({
    url: '/user/info',
    method: 'get'
  })
}

export const logoutApi = () => {
  return request({
    url: '/user/logout',
    method: 'post'
  })
}
