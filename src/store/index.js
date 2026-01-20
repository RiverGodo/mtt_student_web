import Vue from 'vue'
import Vuex from 'vuex'
import env from '_conf/env'

import user from './module/user'
import think from './module/think'
import exam from './module/exam'
import main from './main'
Vue.use(Vuex)

export default new Vuex.Store({
  strict: env !== 'production',
  ...main,
  modules: {
    user,
    think,
    exam
  }
})
