export default {
  state: {
    // ThinkingLeft  性别
    thinkSex: {},
    clinicalTitle: '',
    thinkAge: [],
    patientInfo: {},
    thinkSearch: '',
    noCheckList: [],
    scoreQuerys: {}
  },
  mutations: {
    SCOREQUERY(state,it){
      state.scoreQuerys = it
    },
    AGE(state,it){
      state.thinkAge = it
    },
    think_sex(state, it) {
      state.thinkSex = it
    },
    clinicalTit(state, it){
      state.clinicalTitle = it
    },
    caseSearch(state, it){
      state.thinkSearch = it
    },
    assistInspect(state, it){
      state.noCheckList = it
    }
  }
}
