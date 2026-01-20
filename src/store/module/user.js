import {login, logout} from '@/api/user'
import {setToken, getToken} from '@/libs/util'
import { Message } from 'iview'

export default {
    state: {
        userName: '',
        userId: '',
        avatorImgPath: '',
        token: () => {
            return getToken()
        },
        access: ''
    },
    mutations: {
        setAvator(state, avatorPath) {
            state.avatorImgPath = avatorPath
        },
        setUserId(state, id) {
            state.userId = id
        },
        setUserName(state, name) {
            state.userName = name
        },
        setAccess(state, access) {
            state.access = access
        },
        setToken(state, token) {
            state.token = token
            setToken(token)
        }
    },
    actions: {
        // 登录
        handleLogin({commit}, params) {
            // userName = userName.trim()
            return new Promise((resolve, reject) => {
                login(params).then(res => {
                    console.log(res);
                    if (res.res_code == 1) {
                        const data = res.data
                        commit('setToken', data.token)
                        commit('setAvator', data.img_url)
                        commit('setUserName', data.realname)
                        localStorage.setItem('USERINFO', JSON.stringify(data));
                        // commit('setUserId', data.user_id)
                        // commit('setAccess', data.access)
                        resolve(data)
                    }
                }).catch(err => {
                    reject(err)
                })
            })
        },
        // 退出登录
        handleLogOut({state, commit}) {
            return new Promise((resolve, reject) => {
                let d = state.token || getToken()
                logout(d)
                    .then(() => {
                        localStorage.removeItem('USERINFO');
                        localStorage.removeItem('InterrogationName');
                        localStorage.removeItem('getCheckList');
                        localStorage.removeItem('NineStrokesType');
                        localStorage.removeItem('ENDTIME');
                        commit('setToken', '')
                        // commit('setAccess', [])
                        resolve()
                    })
                    .catch(err => {
                        reject(err)
                    })
            })
        },
        // 获取用户相关信息
        // getUserInfo ({ state, commit }) {
        //   return new Promise((resolve, reject) => {
        //     getUserInfo(state.token)
        //       .then(res => {
        //         const data = res.data
        //         resolve(data)
        //       })
        //       .catch(err => {
        //         reject(err)
        //       })
        //   })
        // }
    }
}
