import axios from '@/libs/api.request'
import { TOKEN_KEY } from '@/libs/util'
import Cookies from 'js-cookie'
let method = 'post'

export const postData = (url, data) => {
  let token = Cookies.get(TOKEN_KEY)
  return axios.request({
    url: url,
    data: {token,...data},
    method
  })
}

