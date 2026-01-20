<template>
    <div class="find-record-content">
        <audio :autoplay="autoplay" :class="baseAudioClass" class="line_result-img-margin"
                  :src="baseAutoplay"></audio>
        <audio :autoplay="bodyAutoplay" :class="bodyAudioClass"  class="line_result-img-margin"
                  :src="bodyAutoplayUrl"></audio>
        <modal-icon :icon-modal-show="bodyImgModalShow" :icon-val="imgVal" @close-modal="imgModal"/>
        <modal-icon :icon-modal-show="videoModalShow" :icon-val="videoVal" @close-modal="closeVideo"/>
        <modal-icon :icon-modal-show="iconModalShow" :icon-val="iconVal" @close-modal="closeModal"/>
        <modal-icon :icon-modal-show="baseImgModalShow" :icon-val="basisImgVal" @close-modal="imgModalBasis"/>
        <modal-icon :icon-modal-show="basisVideoModalShow" :icon-val="basisVideoVal" @close-modal="basisCloseVideo"/>
        <modal-record :record-modal-show='recordModalShow' :record-val="recordVal" @childrenRecord='childrenRecord' />
        <div class="box" v-for="(it,k) in operationVal" :key="k" >
           <div v-if='it.type=="接诊"'>
              <div class="title">
                <span class="title-time">{{it.create_time}}</span>
                <span class="title-operation">接诊</span>
            </div>
            <div class="detail2">
                <div :class="it.content.degree ? `chat-card-case${it.content.degree}` : 'chat-card-case0'" class="detail-img"></div>
                <div class="detail-char"><span v-text="degrees[it.content.degree]"></span><span v-if="it.content.degree">症状：</span>{{it.content.symptom}}</div>
            </div>
           </div>
            <div v-else-if='it.type=="拟诊"'>
              <div  class="title">
                <span class="title-time">{{it.create_time}}</span>
                <span class="title-operation">拟诊</span>
            </div>
            <div v-if="it.content&&it.content.length>0" v-for="(t,index) in it.content" :key="index" class="detail">
                <Tooltip :max-width="basisMaxWidth" theme='light' :transfer='true'
                placement='bottom-start' :content="t.type ? (types[t.type] + '诊断：' + t.case_diagnosis_name) : t.case_diagnosis_name">
                 <span style="display:flex">
                    <span class="operate-magin">{{t.operate}}</span>
                    <span :class="t.type?`main-diagnosis-item-t${t.type}`:'main-diagnosis-item-t0'" class="detail-img-quasi"></span>
                    <span class="detail-char-basis" :style="{'width': (basisMaxWidth - 60) + 'px' }">
                        <span v-text="types[t.type]"></span>
                        <span v-if="t.type">诊断：</span>
                        <span>{{t.case_diagnosis_name}}</span>
                    </span>
                 </span>
                </Tooltip>
             </div>
           </div>
            <div v-else-if='it.type=="问诊"' @click="handleModalRecord(it)">
              <div  class="title">
                <span class="title-time">{{it.create_time}}</span>
                <span class="title-operation">问诊</span>
            </div>
            <div class="detail-char detail-char-active">问诊记录</div>
            <!-- <div v-if="it.content&&it.content.length>0" v-for="(t,index) in it.content" :key="index" class="detail-inter">
                <div  v-if="index<2"  class="detail-char detail-char-active">
                <span v-if="t.question">我：{{t.question}}</span>
                <span v-if="t.answer">  {{docName}}；{{t.answer}}</span></div>
            </div> -->
            </div>

           <div v-else-if='it.type=="依据"&&it.content&&it.content.length>0'  v-for="(t,index) in it.content" :key="index">
              <div  class="title">
                <span class="title-time">{{it.create_time}}</span>
                <span class="title-operation">{{t.type}}</span>
            </div>
            <!-- <p class="type_child" v-if="it.type_child">{{it.type_child}}</p> -->
            <div v-if='t.arr&&t.arr.length>0' v-for="(m,i) in t.arr" :key="i">
              <div  class="detail">
                  <Tooltip :max-width="basisMaxWidth" theme='light' :transfer='true'
                  placement='bottom-start' :content="m.content.name ? m.content.name : m.content.question+m.content.answer">
                  <span class="detail-char-basis2" :style="{'width': (basisMaxWidth - 40) + 'px' }">
                    <span v-if="m.type">{{i+1}}：</span>
                    <span v-if='m.content' class="basis-blacks" :style="{'width': (basisMaxWidth - 62) + 'px !important' }" @click="mediaTypeNone(m)"  style="cursor: pointer;">
                        <span class="blacks detail-char2" :style="{'max-width': (basisMaxWidth - 95) + 'px !important' }">{{ basisTit(m.content) }}</span>
                        <img v-if="m.content.type == 'ExaminationReport'&&m.content.detail.length>0" class="detail-char-imgs basis-img" @click="handleModalImg(m.content)" :src="tableImg"/>
                        <img v-if="m.content.type == 'ImageData'&&m.content.detail.length>0" class="detail-char-imgs basis-img" @click="handleModalImg(m.content)" :src="wordImg"/>
                        <span v-if="m.content.result&&m.content.result.length>0">
                          <span v-for="(item1, index1) in m.content.result" :key="index1">
                            <span v-for="(item2, index2) in item1.detail" :key="index2">
                              <img class="detail-audio-img basis-img" v-if="item2.result_media_type&&item2.result_media_type =='Audio'" :src="audioImg"
                                @click="baseAutodio(it.type,item2.result_media_url,it,item2)" />
                              <img class="detail-video-img basis-img" @click=basisModalVideo(item2,m.content.name) v-if="item2.result_media_type&&item2.result_media_type == 'Video'" :src="videoImg" />
                              <img @click=handleModalImgBasis(item2,m.content.name) v-if="item2.result_media_type&&item2.result_media_type == 'Picture'" class="detail-char-imgs basis-img" :src="imgs"/>
                            </span>
                          </span>
                        </span>
                    </span>
                  </span>
                  </Tooltip>
              </div>
              <div :max-width="basisMaxWidth" v-if="m.content.detail&&m.content.detail.length>0&&m.content.detail.length > 1">
                  <div class="basis-more"  v-for="(k,j) in m.content.detail" :key="j">
                    <span v-if="m.content.detail.length>1" v-text="handleTitle(k,j)"></span>
                    <img class="detail-audio-img" v-if="m.content.result_media_type&&m.content.result_media_type =='Audio'" :src="audioImg"
                      @click="baseAutodio(it.type,k.result_media_url,it,k)" />
                    <img class="detail-video-img" @click=basisModalVideo(k,handleTitle(k,j)) v-if="m.content.result_media_type&&m.content.result_media_type == 'Video'" :src="videoImg" />
                    <img @click=handleModalImgBasis(k,handleTitle(k,j)) v-if="m.content.result_media_type&&m.content.result_media_type == 'Picture'" class="detail-char-imgs" :src="imgs"/>
                  </div>
              </div>
            </div>
           </div>
           <div v-if='it.type=="体格检查"'>
              <div  class="title">
                <span class="title-time">{{it.create_time}}</span>
                <span class="title-operation">体格检查</span>
            </div>
            <div class="detail" style="cursor: pointer;">
              <div v-for="(item1, index1) in it.content.result" :key="index1">
                <div v-if="item1.detail&&item1.detail.length>0" >
                  <div v-for="(t,i) in item1.detail" :key="i" class="basis-more detail-char-auxiliary">
                    <span class="detail-char2" v-html="physicalTit(it,t,i)"></span>
                    <img class="detail-audio-img" v-if="t.result_media_type&&t.result_media_type =='Audio'" :src="audioImg"
                      @click="baseAutodio(it.type,t.result_media_url,it,t)" />
                    <img @click=handleModalImgBody(t,i) v-if="t.result_media_type&&t.result_media_type == 'Picture'" class="detail-char-imgs" :src="imgs"/>
                    <img class="detail-video-img" @click=handleModalVideo(t,i) v-if="t.result_media_type&&t.result_media_type == 'Video'" :src="videoImg" />
                  </div>
                </div>
                <div class="basis-more" @click="mediaTypeNone(it)" v-else>
                    <span class="detail-char-auxiliary">
                          <span class="detail-char2" v-if="it.type_child">{{it.type_child}}：</span>
                          <span class="detail-char2" v-if="it.content.name">{{it.content.name}}</span>
                    </span>
                </div>
              </div>
            </div>
           </div>
            <div v-else-if='it.type=="辅助检查"'>
              <div  class="title">
                <span class="title-time">{{it.create_time}}</span>
                <span class="title-operation">辅助检查</span>
             </div>
              <div v-if="it.content"  class="detail">
                  <div class="detail-char-auxiliary">
                      <span class="detail-char3">{{it.content.name}} </span>
                    <img v-if="it.content.type == 'ExaminationReport'&&it.content.detail.length>0" class="detail-char-imgs" @click="handleModalImg(it.content)" :src="tableImg"/>
                    <img v-if="it.content.type == 'ImageData'&&it.content.detail.length>0" class="detail-char-imgs" @click="handleModalImg(it.content)" :src="wordImg"/>
                  </div>
              </div>
            </div>

            <div v-else-if="(it.type =='问诊解读' || it.type =='问诊解答' ||
        it.type =='体格检查解读' || it.type =='体格检查解答' ||
        it.type =='诊断分析解读' || it.type =='诊断分析解答' ||
        it.type =='辅助检查解读' || it.type =='辅助检查解答')">
              <div  class="title">
                <span class="title-time">{{it.create_time}}</span>
                <span class="title-operation">{{it.type}}</span>
            </div>
            <div class="detail">
                <Tooltip  :max-width="basisMaxWidth" theme='light'  :transfer='true' :offset=-13
                 placement='top-start' :content="handleTit(it)">
                <span class="detail-char-basis" :style="{'width': (basisMaxWidth - 40) + 'px' }">
                  <span v-if="it.content.label">{{it.content.label}}：</span>
                    {{it.content.content}}
                  <span v-text="it.content.radio"></span>
                </span>
                </Tooltip>
            </div>
            </div>
        </div>
    </div>
</template>

<script>
import iconModalImg from '_static/Icon/20-1.png'
import headIcon from '_static/Icon/02.png'
import {getData} from '@/api/data'
import Url from '_conf/media'
import audioImg from '_static/Icon/15-audio.png'
import imgs from '_static/Icon/15-img.png'
import videoImg from '_static/Icon/video-play.png'
import { mapState, mapActions } from 'vuex'
import $allAudio from '@/NewVue'
import ModalIcon from './IconModal/index.vue'
import ModalRecord from './ModalRecord/index.vue'
import wordImg from '@/assets/images/word.png'
import tableImg from '@/assets/images/table.png'

export default {
  name: 'index',
  props:{
    tabPanes: {
      type:String,
      default:''
    },
    typeRecord: {
      type:String,
      default:''
    },
  },
  components: { ModalIcon, ModalRecord },
  data () {
    return {
      wordImg, tableImg,
      operationKey: ['time', 'project', 'detail'],
      docName: JSON.parse(localStorage.getItem('InterrogationName')).patient_name,
      operationVal: [],
      iconModalShow: false,
      iconVal: {},
      recordModalShow: false,
      recordVal: {},
      degrees: {1:'简单',2:'适中',3:'困难'},
      types: {1:'主要',2:'次要',3:'鉴别'},
      Url,
      autoplay: false,
      baseAutoplay: '',
      bodyAutoplay: false,
      bodyAutoplayUrl: '',
      imgs,
      audioImg,
      baseImgModalShow: false,
      imgVal: {},
      videoVal: {},
      videoModalShow: false,
      basisVideoVal: {},
      basisVideoModalShow: false,
      videoImg,
      baseAudioClass: '',
      bodyAudioClass: '',
      bodyImgModalShow: false,
      basisImgVal: {},
      basisImgVal2: {},
      basisMaxWidth: null,
    }
  },
  computed: {
    ...mapState(['SECREEN_WIDTH','SECREEN_HEIGTH'])
  },
  watch:{
    tabPanes(_new){
      if(_new == 'name2') this.getRecord()
    },
    SECREEN_WIDTH(_new){
      this.setW(_new)
    }
  },
  beforeDestroy(){
    this.getRecord = null;
    this.operationVal = [];
  },
  methods: {
    ...mapActions(['SET_AUDIO_DATA']),
    basisTit(t){
      if(!t) return ''
      return t.question || '' + (t.answer || '') + t.name || ''
    },
    handleTit(it){
      if(it&&it.content){
       return  it.content.radio ? it.content.content+it.content.radio : it.content.content
      }
      return ''
    },
    physicalTit(it,t,i){
      let t1 = it.type_child ? it.type_child + '：' : '';
      let t2 = it.content.name
      // let t2 = it.content.detail.length==1 ? it.content.name : ''
      // let t3 = it.content.detail.length>1 ? this.handleTitle(t,i) : ''
      return t1 + t2 
    },
    basisModalVideo(it, name){
      this.basisVideoVal = it;
      this.basisVideoVal.name = name
      this.basisVideoModalShow = true
    },
    mediaTypeNone(t){
      if(t.content.result_media_type == 'None'){
        this.imgVal = t.content
        this.bodyImgModalShow = true
      }
    },
    handleTitle(t,i){
      return this.$config.handleTitle(t,i)
    },
    handleModalVideo(t,i){
      this.videoVal = t;
      this.videoVal.name = this.handleTitle(t,i)
      this.videoModalShow = true
    },
    basisCloseVideo(val){
      this.basisVideoModalShow = val
    },
    closeVideo(val){
      this.videoModalShow = val
    },
    baseAutodio(type,url,it,t){
        let id = it.id + '' + t.id
        let currentAudioPlay = { type, url, id: +(id)}
        $allAudio.$emit('all-audio-play', currentAudioPlay)
        // this.$emit('audio-play', true)
    },
    handleModalImg (t) {
      console.log(t,'t');
      this.iconVal = t
      this.iconModalShow = true
    },
    handleModalImgBody (t,i) {
      this.imgVal = t
      this.imgVal.name = this.handleTitle(t,i)
      this.bodyImgModalShow = true
    },
    handleModalImgBasis(t,name){
      this.basisImgVal = t
      this.basisImgVal.name = name
      this.baseImgModalShow = true
    },
    handleModalRecord (t) {
      this.recordVal = t
      this.recordModalShow = true
    },
    imgModal (val) {
      this.bodyImgModalShow = val
    },
    imgModalBasis(val){
      this.baseImgModalShow = val
    },
    closeModal (val) {
      this.iconModalShow = val
    },
    childrenRecord (childrenRecord) {
      this.recordModalShow = childrenRecord
    },
    getRecord(){
      getData('train/getHistory').then((res) => {
       if(res.data&&res.data.length>0){
         this.operationVal = res.data
         this.operationVal.map((it) => {
           it.create_time2 = it.create_time
           if(it.create_time) it.create_time = it.create_time.slice(11)
           if(it.content){
              it.content = JSON.parse(it.content)
              if(it.content instanceof Array&&it.content.length>0){
                it.content.map((item) => {
                  if(item.arr) item.arr = JSON.parse(item.arr)
                })
              }
           }
         })
        //  let gist_list = []
        //  this.operationVal.forEach(item => {
        //    if(item.type == '依据') {
        //      gist_list = item.content[0].arr
        //    }
        //  })
          let d = this.$config.setAudioList(this.$config.copy(this.operationVal,[]))
          // let d1 = this.$config.setAudioList(this.$config.copy(gist_list,[]))
          let da = [...d,...this.$store.state.AUDIO_LIST]
          this.SET_AUDIO_DATA(da)
       }
      })
    },
    setW(wid){
     let d = null
     if(this.typeRecord === '1') d = wid*.21
     else d = wid*.21 > 300 ? 300 : wid*.21;
     this.basisMaxWidth = d - 10;
     let heights = document.querySelector('.find-record-content')
     if(heights)  heights.style.width = `${d}px`
    }
  },
  mounted(){
    $GetRecord.$on('GetRecord', () => {
     if(this.getRecord)  this.getRecord()
    })
     let doc = this.SECREEN_HEIGTH
     let heights = document.querySelector('.find-record-content')
     if(heights) heights.style.height = `${doc - 210}px`
     if(this.SECREEN_WIDTH) this.setW(this.SECREEN_WIDTH)
  }
}
</script>
<style land="less" scoped>
@import './index.css';
.operate-magin{
  margin-right: 0.2rem;
}
</style>

