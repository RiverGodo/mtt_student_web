let hei = document.documentElement.clientHeight - 80
let wid = document.body.offsetWidth
let screenWid = document.body.offsetWidth
let heis = screenWid > 1441 ? 24*50 : 24*38
let getW = wid > heis ? wid : heis
const WIDTH = getW < 1200 ? 1200 : getW
export default {
  state: {
    SECREEN_WIDTH: WIDTH,
    SECREEN_HEIGTH: hei > 741 ? hei : 741,
    AUDIO_LIST: [],
    USER_INFO: {},
    TYPEINQUIRY_MAIN_WIDTH: null,
    hour: 0,
    minute: 0,
    second: 0,
    ENDEXAM: false
  },
  mutations: {
    SET_HOUR(state, it) {
      state.hour = it
    },
    SET_MINUTE(state, it) {
      state.minute = it
    },
    SET_SECOND(state, it) {
      state.second = it
    },
    SET_WIDTH(state, it) {
      state.SECREEN_WIDTH = it
    },
    SET_HEIGHT(state, it) {
      state.SECREEN_HEIGTH = it
    },
    SET_ENDEXAM(state, it){
      state.ENDEXAM = it
      EXAM_TIMER&&clearInterval(EXAM_TIMER)
    },
    SET_AUDIO(state, it) {
      state.AUDIO_LIST = it
    },
    SET_TYPEINQUIRY_MAIN_WIDTH(state, it) {
      state.TYPEINQUIRY_MAIN_WIDTH = it
    },
    Count_Time(state, it) {
          if(!state.ENDEXAM&&localStorage.getItem('CASEITEM')){
            if(state.hour == 0 && state.minute == 0 && state.second == 0) {
              state.ENDEXAM = true
            }else{
              let d = JSON.parse(localStorage.getItem('CASEITEM'))
              state.ENDEXAM = false
              d.hour = state.hour
              d.minute = state.minute
              d.second = state.second
              localStorage.setItem('CASEITEM', JSON.stringify(d))
                if(state.second == 0){
                    state.second = 59
                    if(state.minute == 0){
                        state.minute = 59
                        state.hour --
                    }else state.minute --
                }else state.second --
            }
        }
    },
    SET_USER_INFO(state, it) {
      let d = JSON.parse(localStorage.getItem('USERINFO'))
      d.realname = it.realname
      d.phone = it.phone
      d.img_url = it.img_url
      d.sex = it.sex
      localStorage.setItem('USERINFO', JSON.stringify(d))
      state.USER_INFO = d
    },
  },
  actions: {
    SET_AUDIO_DATA({commit}, it) {
      if(it&&it.length>0){
        for(var i=0;i<it.length;i++){
          for(var j=it.length - 1; j > 0; j--){
            if(it[i].id == it[j].id&&it[i].type == it[j].type && i != j){
              it.splice(j, 1);
            }
          }
        }
        commit('SET_AUDIO', it)
      }
    },
    SetDateTime({commit}) {
      var times = Number(JSON.parse(localStorage.getItem('CASEITEM')).duration) * 60
      var dateTime = parseInt(new Date(JSON.parse(localStorage.getItem('CASEITEM')).dateTime)/1000)
      var dateNew = parseInt(new Date()/1000)
      var intervalTime = dateTime + times - dateNew
      if(intervalTime > 0){
          EXAM_TIMER&&clearInterval(EXAM_TIMER)
          let second = intervalTime % 60
          let minute = parseInt(intervalTime / 60) % 60
          let hour = parseInt(intervalTime / 3600) % 24
          commit('SET_SECOND', second)
          commit('SET_MINUTE', minute)
          commit('SET_HOUR', hour)
          EXAM_TIMER = setInterval(() => {
            commit('Count_Time')
          }, 1000)
      }
    }
  }
};

