<template>
    <GuidePage :show="guidePage" @close-guide="closeGuide" @to-enter="toEnter" :guideDetails="guidePageDetails"  class="content-header">
        <!-- 音频 -->
        <AllAudios v-if="currentAudioPlayShow" :currentData="currentAudioPlay" />
        <newHeader class="new-header"  @complete="completes" :btnBoolean="btnBoolean" :btnOrder="btnOrder"/>
        <router-view :key="$route.fullPath"/>
    </GuidePage>
</template>
<script>
  import newHeader from '_c/newHeader'
  import $mockexam from '@/NewVue'
  import $allAudio from '@/NewVue'
  import AllAudios from '_c/AllAudios/index'
  import $allAudioHeight from '@/NewVue'
  import clgVue from '../../../components/newHeader/index.vue';
  import GuidePage from '_c/GuidePage/index'
  import guidePageMinx from '_mixins/guidePage'
  import { postData } from '@/api/postData'

  export default {
    name: "index",
    mixins: [guidePageMinx],
    components: { newHeader, AllAudios, GuidePage },
    data() {
      return{
        btnBoolean: false,
        btnOrder: { num: 2, step: '问诊', title: ['拟诊'] },
        currentAudioPlay: {},
        currentAudioPlayShow: false
      }
    },
    watch:{
      $route(_new){
        this.setBtnBoolean(_new)
        this.setGuidePage()
      }
    },
    computed: {
      path(){
        return this.$route.path
      }
    },
    methods:{
      routePath(){
         if(this.path.includes('exercise')) return this.path.split('/')[3]
      },
      setBtnBoolean(d){
         let r = d.path.split('/');
         this.btnBoolean = r[3] == 'mock-exam'
      },
      completes(){
        let r = this.$route.path.split('/');
        if(r[3] == 'mock-exam') $mockexam.$emit('exams')
      },
      setGuideState(state){
         postData('/v1/user/updUser',{guide_state:String(state)}).then((res) => {
           if(res){
               let len = state
               localStorage.setItem('GUIDESTATE', len ? len : 0)
           }
         })
      },
      handleState(n){
        let state = +localStorage.getItem('GUIDESTATE')
        if(state == n) this.guidePage = true
      },
      guidePageShow(){
         let url = this.routePath()
         if(url){
            // 练习引导页
           switch(url){
             case 'interrogation':
               this.handleState(0)
             break;
             case 'bodyInspect':
                this.handleState(1)
             break;
             case 'assistInspect':
                this.handleState(2)
             break;
             case 'resultInspect':
                this.handleState(3)
             break;
             case 'resultTreat':
                this.handleState(4)
             break;
           }
         }
      },
      setGuidePage(){
        this.guidePageShow()
      },
      toEnter(state){
        this.guidePage = false;
        this.setGuideState(state)
      }
    },
    mounted(){
      this.setGuidePage()
      this.setBtnBoolean(this.$route)
      //  触发音频
      $allAudio.$on('all-audio-play',((res) => {
        this.currentAudioPlay = res
        this.currentAudioPlayShow = true
      }))
    }
  }
</script>
<style scoped>
    .content-header{
        width: 100%;
    }
</style>
