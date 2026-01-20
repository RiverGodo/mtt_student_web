import Vue from 'vue'
import Router from 'vue-router'
import routes from './routers'
import store from '@/store'
import iView from 'iview'
import {getToken, canTurnTo} from '@/libs/util'
import LoadingY from '../plug/index';
import {Message} from 'iview'
import Cookies from 'js-cookie'
import {TOKEN_KEY} from '@/libs/util'
import { postData } from '../api/postData'

Vue.use(LoadingY)
Vue.use(Router)
const router = new Router({
    routes,
    mode: 'history'
})
const LOGIN_PAGE_NAME = 'login'
window.$ResultTreatId = new Vue()
window.$GetRecord = new Vue()
window.$ExamList = new Vue()
window.EXAM_TIMER = null
global.PostData = postData
// router.beforeEach((to, from, next) => {
//     iView.LoadingBar.start()
//     const token = getToken()
//     let isId = (type) => {
//         let query = to.query
//         // if(query.hasOwnProperty('id')&&Number.isInteger(+query.id)){
//         if (type) {
//             next({
//                 name: LOGIN_PAGE_NAME // 跳转到登录页
//             })
//         } else next()
//         // }else Message.warning('请选择机构')
//     }
//     // (to.path !== '/exam-case')
//     Vue.prototype.$clinicalTitle = (to.path !== '/home') ? ((to.path !== '/exam-case') ? '九划临床思维训练平台' : '') : ''
//     if(!token && to.name == 'home' && from.name == 'login') {
//         isId(false)
//     } else if(!token && to.name !== LOGIN_PAGE_NAME) {
//         // 未登录且要跳转的页面不是登录页
//         isId(true)
//     } else if (!token && to.name === LOGIN_PAGE_NAME) {
//         // 未登陆且要跳转的页面是登录页
//         isId(false)
//     } else if (token && to.name === LOGIN_PAGE_NAME) {
//         // 已登录且要跳转的页面是登录页
//         // let id = to.query&&to.query.hasOwnProperty('id')&&to.query.id || ''
//         Cookies.remove(TOKEN_KEY)
//         next({
//             name: LOGIN_PAGE_NAME, // 跳转到登录页
//             // query: {id: id || localStorage.getItem('ORGID')}
//         })
//     } else {
//         next()
//         window.onpopstate = () => {
//             next({path: '/home'})
//         }
//     }
// })
router.afterEach(to => {
    iView.LoadingBar.finish()
    window.scrollTo(0, 0)
})

export default router
