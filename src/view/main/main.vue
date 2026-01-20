<template>
  <Layout class="main">
    <Layout>
      <Header class="header-con">
        <header-bar :collapsed="collapsed" @on-coll-change="handleCollapsedChange" :style="headerStyl">
          <user />
        </header-bar>
      </Header>
      <Content>
        <Layout style="width: 100%;">
          <Content class="content-wrapper">
            <!-- <keep-alive> -->
              <router-view :key="$route.fullPath"/>
            <!-- </keep-alive> -->
          </Content>
        </Layout>
      </Content>
    </Layout>
  </Layout>
</template>
<script>
import HeaderBar from './components/header-bar'
import User from './components/user'
import {mapState,mapActions} from 'vuex'
import { postData } from '../../api/postData'
import minLogo from '@/assets/images/logo-min.jpg'
import maxLogo from '@/assets/images/logo.jpg'
import './main.less'

export default {
  name: 'Main',
  components: { HeaderBar, User },
  data () {
    return {
      collapsed: false,
      minLogo,
      maxLogo,
      isFullscreen: false,
      headerStyl: {},
      wid: null
    }
  },
  computed: {
   ...mapState(['second','hour','minute','SECREEN_WIDTH', 'ENDEXAM']),
  },
  watch: {
    // 判断路由展示标题
    $route (newRoute) {
      this.$store.commit('clinicalTit',this.$clinicalTitle)
      this.setHomeW(this.SECREEN_WIDTH)
      this.endExam(newRoute)
    },
    // 监听宽度自适应布局
    SECREEN_WIDTH(_new){
      let _n = this.$route.name == 'home' ? '' : _new
      this.setHomeW(_n)
    },
    ENDEXAM(_new){
      console.log(_new,'END');
      if(_new) this.endEx(1)
    }
  },
  methods: {
    ...mapActions(['SetDateTime']),
    endExam(_new){
      if(localStorage.getItem('CASEITEM')){
        let d = JSON.parse(localStorage.getItem('CASEITEM'))
        if(_new.name == 'exam-case' || _new.name == 'task-case') {
          this.SetDateTime()
        }else {
          if(d.hasOwnProperty('hour')&&d.hasOwnProperty('second')&&d.hasOwnProperty('minute')) this.SetDateTime()
        }
      }
    },
    endEx(type){
       let url = type ? 'exam/endExam' : 'homework/endHomework'
       let id = JSON.parse(localStorage.getItem('CASEITEM')).id
       let d = type ? {room_id: +id} : {homework_id: +id}
       postData(url, d).then((res) => {
        if(res){
           localStorage.setItem('ENDTIME',res.data.duration)
           this.$Message.success(res.msg);
           let path = type ? '/end-exam' : '/end-task'
           this.$router.replace({ path })
           this.$store.commit('SET_ENDEXAM', false)
          //  this.$router.push({name: 'home'})
           localStorage.removeItem('CASEITEM')
        }
      })
    },
    handleCollapsedChange (state) {
      this.collapsed = state
    },
    getW(){
      this.$nextTick(() => {
      let doc = document.querySelector('.home-content');
      if(doc) this.wid = doc.offsetWidth
      })
    },
    // 修改页面宽度
    setHomeW(_new){
    (() => {
      return new Promise((resolve, reject) => {
        this.getW()
        resolve()
      }).then(() => {
        if(this.$route.name == 'home'){
          if(this.wid) this.headerStyl = {'width': this.wid + 'px'}
        }else{
          if(_new) this.headerStyl = {'width': _new + 'px'}
        }
      })
    })()
    }
  },
  mounted () {
    this.endExam(this.$route)
    // 初始化用户信息，页面标题，页面宽度
    if(JSON.parse(localStorage.getItem('USERINFO'))){
      let data = JSON.parse(localStorage.getItem('USERINFO'))
      this.$store.commit('setAvator', data.img_url)
      this.$store.commit('setUserName', data.realname)
      this.$store.commit('SET_USER_INFO', JSON.parse(localStorage.getItem('USERINFO')))
    }
    this.$store.commit('clinicalTit',this.$clinicalTitle)
    this.setHomeW()
  }
}
</script>
<style scoped>
  /deep/ .ivu-layout-header{
    height: 1.6rem;
    line-height: 1.6rem;
  }
  /deep/ .ivu-layout-content{
    display: flex;
  }
</style>
