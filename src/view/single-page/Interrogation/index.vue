<template>
    <div class="interrogation" ref="interrogation">
        <!-- 布局组件 -->
        <PanelSegmentation>
        <!-- <think-row type="3" :arrow=true> -->
            <!--左侧 问诊类型 -->
            <type-inquiry title="问诊类型" type-url='train/getInquiries' :attributes='attributesAll'
                          @type-problem="problemVal" slot="left" :isTooltip="true"></type-inquiry>
            <!-- :style="styleMinHeight" -->
            <div :style="styleMinHeight" slot="main" class="interrogation-main">
                <div class="interrogation-main-time">{{dataTime}}</div>
                <!-- 与患者的聊天信息 -->
                <diagnosis  :chatData="chatList" class="diagnosis-chat" v-if="diagnosiShow"></diagnosis>
                <!-- 问题提示 Card -->
                <problem v-if="problemShow" class="problems" @select-problem="selProblem" :problems="problemList"/>
                <div class="interrogation-doctor" :style='interrogationInput'>
                    <!-- 患者信息弹框 -->
                    <info-card v-if="interrogationCard" @click="interrogationHide" :doctor="doctorData"/>
                    <!-- 发送问题 -->
                    <Input id="vSearchInquiringsInter" class="interrogation-problem"  size="large" v-model="problem" @on-search="problemSearch"
                           @on-change="problemSear" @on-enter="problemSearch" search enter-button="发送" placeholder="请输入问题" :class="inputNone ? 'input-none' : ''">
                        <Button type="primary">发送</Button>
                    </Input>
                </div>
            </div>
             <!--右侧 拟诊、操作记录 -->
            <quasi-diagnosis type-diagnosis='1' class="quasi-diagnosis" slot="right"/>
        <!-- </think-row> -->
        </PanelSegmentation>
    </div>
</template>
<script>
  import ThinkRow from '_c/ThinkingRow/index.vue'
  import TypeInquiry from '_c/TypeInquiry/index.vue'
  import InfoCard from './InfoCard/index'
  import QuasiDiagnosis from './QuasiDiagnosis/index.vue'
  import { getData } from '@/api/data'
  import { postData } from '@/api/postData'
  import newHeader from '_c/newHeader/index.vue'
  import $quasi from '@/NewVue'
  import $inquiries from '@/NewVue'
  import { mapState } from 'vuex'
  import problem from './problem/index'
  import diagnosis from './diagnosis/index'
  import PanelSegmentation from '_c/panel-segmentation/index'
  export default {
    components: {ThinkRow, TypeInquiry, InfoCard, problem, diagnosis, QuasiDiagnosis, newHeader, PanelSegmentation},
    data() {
      return {
        attributesAll: {title: 'talk_group', query: 'talk_group', child: 'question'},
        interrogationCard: false,
        problem: '',
        doctorData: {},
        problemList: [],
        styleMinHeight: {},
        problemShow: false,
        selectProblems: null,
        diagnosiShow: true,
        chatList: [],
        interrogationInput: '',
        dataTime: '',
        inputNone: false,
        timers: null
      }
    },
    computed: {
    ...mapState(['SECREEN_HEIGTH'])
    },
    watch:{
      // 关闭患者信息弹框
      interrogationCard(_new){
        let bod = document.body
        if(_new){
          bod.onclick = () => {
            this.interrogationCard = false
          }
        }else bod.onclick = null
      },
      SECREEN_HEIGTH(_new){
          this.setPaneInit()
      },
      // 初始化 左侧 问诊类型 右侧 拟诊
      $route(_new,_old){
       if(_new.path !== '/thinking-training'){
         this.Initialization()
         $inquiries.$emit('type-inquiry-inquiries')
       }
      },
      // 关闭 问题提示 Card
      problemShow(_new){
        let doc = document.querySelector('#vSearchInquiringsInter')
        let bod = document.body;
       if(_new) {
          doc.onclick = (e) => {
            if (e && e.stopPropagation)  e.stopPropagation()
            if (window.event) window.event.cancelBubble = false
          }
          bod.onclick = () => { this.problemShow = false }
       }else{
         doc.onclick = null;
         bod.onclick = null;
       }
      }
    },
    beforeDestroy(){
      this.$refs.interrogation = null;
      this.getTalkHistory = null;
      this.Initialization = null;
      this.problemSear = null;
      this.getChatData = null;
      this.timers&&clearInterval(this.timers)
    },
    methods: {
      interrogationHide() {
        this.interrogationCard = false
      },
      problemVal(val) {
        this.problem = val.question
        this.selectProblems = val
        this.problemSearch()
      },
      // 选中的问题提示
      selProblem(val) {
        if (val) {
          this.selectProblems = val
          this.problem = val.question
          this.problemShow = false
        }
      },
      // 新增问诊记录
      getChatData(talk_id, data) {
        postData('train/addTalkBasis', {talk_id}).then((res) => {
          if (res) {
            this.chatList = [...this.chatList, data];
            $GetRecord.$emit('GetRecord')
            this.setScrollTop()
            this.setChatListId()
          }
        })
      },
      // 设置聊天信息的位置
      setScrollTop(){
         this.$nextTick(()=>{
          let doc = document.querySelector('.chats-main-content');
          let hei = document.querySelector('.chats-main-content-scroll')
          if(doc&&hei) doc.scrollTop = hei.offsetHeight
        })
      },
      //发送搜索的问题
      problemSear(){
        setTimeout(() => {
            getData('train/getInquiries', {keyword: this.problem}).then((res) => {
            if(res.data) {
              this.problemList = res.data
              this.problemShow = true
            }
            if(res.data.length == 0) this.inputNone = true
            else this.inputNone = false
          })
        }, 500);
      },
      // 发送问题
      problemSearch(val) {
        if(this.problem) {
          if (this.selectProblems) {
            this.getChatData(this.selectProblems.id, this.selectProblems)
            this.problemShow = false
            this.interrogationCard = false
            this.problem = ''
            this.diagnosiShow = true
            this.selectProblems = null
          } else {
          this.$Message.warning('问题不能为空');
          }
        }
      },
      // show 控制患者信息弹框显示隐藏
      setChatListId(){
         this.chatList.map((it,i) => {
            it.id = i+1
            it.show = false
          })
      },
      // 查询问诊聊天记录
      getTalkHistory() {
        postData('v1/exercise/getCheckedInquiries').then((res) => {
          if(res.res_code == 1){
            this.chatList = res.data
            this.setChatListId()
            this.interrogationCard = this.chatList && this.chatList.length > 0 ? false : true
          }
        })
      },
      getTime(n) {
        return n < 10 ? `0${n}` : n
      },
      setPaneInit(){
        let screenWid = window.screen.width
          if(screenWid){
            let he = document.documentElement.clientHeight;
            let fonts = screenWid > 1441 ? 50 : 38
            let h = he/fonts - 2.8
            this.styleMinHeight = {'height': `${h}rem` }
            let heights = document.querySelector('.quasi-diagnosis')
            if(heights) heights.style.height = `${h}rem`
            this.interrogationInput = { 'bottom': 0.6+'rem' }
            let doc  = document.querySelector('.find-record-content')
            if(doc) doc.style.height = `${h-1}rem`
          }
      },
      setTimes(){
        this.timers = setInterval(() => {
            this.$nextTick(() => {
              this.dataTime = `${this.getTime(new Date().getHours())}:${this.getTime(new Date().getMinutes())}`
            })
        }, 60000)
      },
      // 初始化及获取患者信息
      Initialization(){
          this.dataTime = `${this.getTime(new Date().getHours())}:${this.getTime(new Date().getMinutes())}`
          this.setTimes()
          this.getTalkHistory()
          this.setPaneInit()
          if (localStorage.getItem('InterrogationName')) {
            this.doctorData = JSON.parse(localStorage.getItem('InterrogationName'))
          }
      }
    },
    mounted() {
      this.Initialization()
    }
  }
</script>
<style scoped lang="less">
    @import "./index.css";
    /deep/ .type-inquiry-tooltip{
      width: 100% !important;
    }
    /deep/ .type-inquiry-text{ width: calc(100% - 1.6rem) !important}
    .input-none{
        /deep/ .ivu-input{
            background-color: #eee;
        }
        /deep/ .ivu-input-group-append{
            background-color: #ccc !important;
            border: none;
        }
    }
</style>
