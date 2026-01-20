import Vue from 'vue'
import App from './App'
import router from './router'
import store from './store'
import iView from 'iview'
import config from '@/config'
import './less'
// 实际打包时应该不引入mock,若接口可用 则注释下列
// import Mock from 'mockjs'
// import env from '../config/env'
// env === 'development' && require('@/mock')
// Vue.prototype.$Mock = Mock
Vue.use(iView)
Vue.config.productionTip = false
Vue.prototype.$config = config

new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})
