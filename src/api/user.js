import axios from '@/libs/api.request'

export const login = ({ username, pwd, subdomain}) => {
  const data = {
    username,
    pwd,
    subdomain
  }
  return axios.request({
    url: '/v1/user/login',
    data,
    method: 'post'
  })
}
export const logout = token => {
  return axios.request({
    url: '/v1/user/logout',
    data:{ token },
    method: 'post'
  })
}
