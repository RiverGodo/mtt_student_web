<template>
<div>
  <audio :autoplay="autoplay" :class="baseAudioClass" :src="baseAutoplay"></audio>
  <Modal class="basis-modal" :z-index="10" :styles="{'top':'9.8%'}" v-model="basisModalShow" width="700" @on-cancel="close">
    <h2 class="quasi-modal-title basis-modal-title">添加依据</h2>
    <h3 class="basis-moal-h" :class="'basis-moal-h' + basisData.type">{{$config.getDiagnosisType(basisData.type)}}诊断-{{basisData.case_diagnosis_name}}</h3>
    <search-inquiring :inputs="searchInput" :list="basisList" @search="searchBasis" :placeholders="basisPlaceholder" />
    <div ref="basisMoalContainer" class="basis-moal-checkbox-list">
        <Tabs value="name1">
            <TabPane label="全部" name="name1">
                <div v-for="(item,index) in checkboxList" :key="index">
                    <div v-if="item" class="basis-moal-checkbox-item cursors" >
                        <img class="basis-moal-Checkbox-left-img" :src="item.img" />
                        <span v-if="item.content" class="basis-moal-Checkbox-text">
                          <span  @click="mediaTypeNone(item)">
                          <span v-if="!item.content.category_name"><span class="label-type" v-text="typeTit[item.type]"></span></span>
                          <span v-if="item.content.category_name">{{item.content.category_name}}：</span>
                          <span v-if="item.content.question">问：{{item.content.question}}</span>
                          <span v-if="item.content.answer">答：{{item.content.answer}}</span>
                          <span v-if="item.content.name">{{item.content.name}}</span>
                          </span>
                          <span v-if="item.content.result&&item.content.result.length>0">
                            <span v-for="(item1, index1) in item.content.result" :key="index1">
                              <span v-for="(t,i) in item1.detail" :key="i">
                                <img class="detail-video-img" v-if="t.result_media_type&&t.result_media_type == 'Video'" :src="videoImg"  @click=handleModalvideo(t,i) />
                                <img class="result_report_url-img" v-if="t.result_media_type=='Picture'" :src="imgs" @click="viewImg(t,i,true)" />
                                <img v-if="t.result_media_type&&t.result_media_type=='Audio'" class="detail-audio-img" :src="audioImg"
                                     @click="baseAutodio(item.type,t.result_media_url,item,t)" />
                                <img v-if="item.content.type == 'ExaminationReport'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="tableImg"/>
                                <img v-if="item.content.type == 'ImageData'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="wordImg"/>
                              </span>
                            </span>
                          </span>
                          <img v-if="item.content.type == 'ExaminationReport'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="tableImg"/>
                          <img v-if="item.content.type == 'ImageData'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="wordImg"/>
                        </span>
                        <div class="basis-moal-Checkbox-icon-right">
                            <img @click="setImg(item,1,index,item.img1)" class="basis-moal-Checkbox-right-img" :src="item.img1" />
                            <img @click="setImg(item,2,index,item.img2)" class="basis-moal-Checkbox-right-img" :src="item.img2" />
                            <img @click="setImg(item,3,index,item.img3)" class="basis-moal-Checkbox-right-img" :src="item.img3" />
                        </div>
                    </div>
                </div>
            </TabPane>
            <TabPane label="问诊" name="name2">
                <div v-for="(item,index) in checkboxList" :key="index">
                    <div v-if="item.content.question" class="basis-moal-checkbox-item cursors" >
                        <img class="basis-moal-Checkbox-left-img" :src="item.img" />
                        <span v-if="item.content" class="basis-moal-Checkbox-text">
                          <span  @click="mediaTypeNone(item)">
                          <span v-if="!item.content.category_name"><span class="label-type" v-text="typeTit[item.type]"></span></span>
                          <span v-if="item.content.category_name">{{item.content.category_name}}：</span>
                          <span v-if="item.content.question">问：{{item.content.question}}</span>
                          <span v-if="item.content.answer">答：{{item.content.answer}}</span>
                          </span>
                        </span>
                        <div class="basis-moal-Checkbox-icon-right">
                            <img @click="setImg(item,1,index,item.img1)" class="basis-moal-Checkbox-right-img" :src="item.img1" />
                            <img @click="setImg(item,2,index,item.img2)" class="basis-moal-Checkbox-right-img" :src="item.img2" />
                            <img @click="setImg(item,3,index,item.img3)" class="basis-moal-Checkbox-right-img" :src="item.img3" />
                        </div>
                    </div>
                </div>
            </TabPane>
            <TabPane label="体格检查" name="name3">
                <div v-for="(item,index) in checkboxList" :key="index">
                    <div v-if="item.content.name && item.content.result" class="basis-moal-checkbox-item cursors" >
                        <img class="basis-moal-Checkbox-left-img" :src="item.img" />
                        <span v-if="item.content" class="basis-moal-Checkbox-text">
              <span  @click="mediaTypeNone(item)">
              <span v-if="!item.content.category_name"><span class="label-type" v-text="typeTit[item.type]"></span></span>
              <span v-if="item.content.category_name">{{item.content.category_name}}：</span>
              <span v-if="item.content.name && item.content.result">{{item.content.name}}</span></span>
              <span v-if="item.content.result&&item.content.result.length>0">
                <span v-for="(item1, index1) in item.content.result" :key="index1">
                  <span v-for="(t,i) in item1.detail" :key="i">
                    <img class="detail-video-img" v-if="t.result_media_type&&t.result_media_type == 'Video'" :src="videoImg"  @click=handleModalvideo(t,i) />
                    <img class="result_report_url-img" v-if="t.result_media_type=='Picture'" :src="imgs" @click="viewImg(t,i,true)" />
                    <img v-if="t.result_media_type&&t.result_media_type=='Audio'" class="detail-audio-img" :src="audioImg"
                         @click="baseAutodio(item.type,t.result_media_url,item,t)" />
                    <img v-if="item.content.type == 'ExaminationReport'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="tableImg"/>
                    <img v-if="item.content.type == 'ImageData'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="wordImg"/>
                  </span>
                </span>
              </span>
            </span>
                        <div class="basis-moal-Checkbox-icon-right">
                            <img @click="setImg(item,1,index,item.img1)" class="basis-moal-Checkbox-right-img" :src="item.img1" />
                            <img @click="setImg(item,2,index,item.img2)" class="basis-moal-Checkbox-right-img" :src="item.img2" />
                            <img @click="setImg(item,3,index,item.img3)" class="basis-moal-Checkbox-right-img" :src="item.img3" />
                        </div>
                    </div>
                </div>
            </TabPane>
            <TabPane label="辅助检查" name="name4">
                <div v-for="(item,index) in checkboxList" :key="index">
                    <div v-if="item.content.name && item.content.type" class="basis-moal-checkbox-item cursors" >
                        <img class="basis-moal-Checkbox-left-img" :src="item.img" />
                        <span v-if="item.content" class="basis-moal-Checkbox-text">
              <span  @click="mediaTypeNone(item)">
              <span v-if="!item.content.category_name"><span class="label-type" v-text="typeTit[item.type]"></span></span>
              <span v-if="item.content.category_name">{{item.content.category_name}}：</span>
              <span v-if="item.content.name">{{item.content.name}}</span></span>
              <img v-if="item.content.type == 'ExaminationReport'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="tableImg"/>
              <img v-if="item.content.type == 'ImageData'&&item.content.detail.length>0" class="result_report_url-img" @click="viewImg(item.content,i,false)" :src="wordImg"/>
            </span>
                        <div class="basis-moal-Checkbox-icon-right">
                            <img @click="setImg(item,1,index,item.img1)" class="basis-moal-Checkbox-right-img" :src="item.img1" />
                            <img @click="setImg(item,2,index,item.img2)" class="basis-moal-Checkbox-right-img" :src="item.img2" />
                            <img @click="setImg(item,3,index,item.img3)" class="basis-moal-Checkbox-right-img" :src="item.img3" />
                        </div>
                    </div>
                </div>
            </TabPane>
        </Tabs>
    </div>
    <div slot="footer" >
       <div class="basis-footer">
        <Button class="basis-add-btn" @click="addBasise" type="primary" size="large">保存</Button>
       </div>
    </div>
  </Modal>
  <modal-icon :picture=true :icon-modal-show="iconModalShow" :icon-val="iconVal" @close-modal="closeModal"/>
  <modal-icon :icon-modal-show="videoModalShow" :icon-val="videoVal" @close-modal="closeVideo"/>
  </div>
</template>
<script>
import SearchInquiring from '_c/SearchInquiring/index.vue'
import support from '_static/Icon/16-2.png'
import noSupport from '_static/Icon/16-4.png'
import noMark from '_static/Icon/16-3.png'
import unrelated from '_static/Icon/15-20.png'
import supportGrey from '_static/Icon/15-1.png'
import noSupportGrey from '_static/Icon/15-2.png'
import noMarkGrey from '_static/Icon/15-3.png'
import imgs from '_static/Icon/15-img.png'
import types from '@/types'
import './index.css'
import '../AddQuasi/index.css'
import { getData } from '@/api/data'
import { postData } from '@/api/postData'
import videoImg from '_static/Icon/video-play.png'
import ModalIcon from '../FindRecord/IconModal/index.vue'
import audioImg from '_static/Icon/15-audio.png'
import Url from '_conf/media'
import $allAudio from '@/NewVue'
import { mapActions } from 'vuex'
import $UpDatedResultInspect from '@/NewVue'
import wordImg from '@/assets/images/word.png'
import tableImg from '@/assets/images/table.png'
export default {
  components: { SearchInquiring, ModalIcon},
  props: {
    basisData: {
      ...types.PropsObject()
    },
    basisShow: {
      ...types.PropsBoolean()
    },
    types:{
      ...types.PropsString()
    }
  },
  data () {
    return {
      iconVal:{},
      iconModalShow:false,
      single: false,
      label: '',
      wordImg, tableImg,
      basisPlaceholder: '搜索依据',
      basisModalShow: false,
      searchInput: '',
      addBtn: false,
      basisListKey: ['text', 'img'],
      basisListVal: [['支持依据', support], ['排除依据', noSupport], ['不确定', noMark], ['未关联', unrelated]],
      basisList: [],
      unrelated,
      support,
      noMarkGrey,
      noSupportGrey,
      supportGrey,
      imgs,
      checkboxList:[],
      checkboxList2:[],
      videoImg,
      videoModalShow: false,
      videoVal:{},
      autoplay: false,
      baseAutoplay: '',
      baseAudioClass:'',
      audioImg,
      Url,
      typeTit:{1: '问诊', 2: '体检', 3: '辅检查'},
      checkAudioPlay: false
    }
  },
  watch: {
    basisShow (_new) {
      this.basisModalShow = _new
      this.searchInput = '';
      if(_new){
        this.getBasis()
      }
    },
    checkboxList(_new){
     this.checkboxList = _new
    },
    basisData(_new){
      this.basisData = _new;
    }
  },
  methods: {
    ...mapActions(['SET_AUDIO_DATA']),
    // 处理音频
    baseAutodio(type,url,it,t){
      let id = it.id + '' + t.id
      let currentAudioPlay = { type, url, id: +(id)}
      $allAudio.$emit('all-audio-play', currentAudioPlay)
      this.checkAudioPlay = true
    },
    handleTitle(t,i){
      return this.$config.handleTitle(t,i)
    },
    mediaTypeNone(t){
      if(t.content.result_media_type == 'None'){
        this.videoVal = t.content
        this.videoModalShow = true
      }
    },
    handleModalvideo(t,i){
      this.videoVal = t;
      this.videoVal.name = this.handleTitle(t,i)
      this.videoModalShow = true
    },
    closeVideo(val){
      this.videoModalShow = val
    },
    viewImg(t,i,type){
      this.iconModalShow = true
      this.iconVal = t
      if(type) this.iconVal.name = this.handleTitle(t,i)
    },
    viewImg2(it){
      this.iconModalShow = true
      this.iconVal = it
    },
    closeModal(val) {
      this.iconModalShow = val
    },
    //初始化依据
    setState(basisx){
       if(this.checkboxList&&this.checkboxList.length>0){
          this.checkboxList.map((it,k) => {
            it.checked = false
            it.state = -1
            if(it.content) it.content = JSON.parse(it.content)
            it.img = unrelated
            it.img1 = supportGrey
            it.img2 = noSupportGrey
            it.img3 = noMarkGrey
            if(basisx&&basisx.length>0){
              basisx.forEach((item) => {
              if(it.id === item.id){
                it.state = item.state;
                it.checked = true;
                switch(it.state)
                  {
                  case 2:
                  it.img = support
                  it.img1 = support
                    break;
                  case 0:
                    it.img = noSupport
                    it.img2 = noSupport
                    break;
                  case 1:
                    it.img = noMark
                    it.img3 = noMark
                  break;
                }
              }
               })
            }
           })
       }
    },
    //处理诊断状态  state img checked
    // state -1未关联0不支持1不确定2支持
    setImg(item,type,i,states){
        if(type == 2 &&  this.basisData.type != 3) {
            this.$Message.info('不能添加排除依据')
            return
        }
      this.checkboxList.map((it,k) => {
        if(k===i){
          if(it.id === item.id){
              it.checked = false
              it.state = -1
              it.img = unrelated
              it.img1 = supportGrey
              it.img2 = noSupportGrey
              it.img3 = noMarkGrey
              if(type===1){
              it.checked = states == support ? false :true
              it.state = states == support ? -1 : 2
              it.img = states == support ? unrelated :support
              it.img1 = states == support ? supportGrey :support
              }else if(type === 2){
              it.checked = states == noSupport ? false :true
              it.state = states == noSupport ? -1 : 0
              it.img = states == noSupport ? unrelated :noSupport
              it.img2 = states == noSupport ? noSupportGrey :noSupport
              }else if(type === 3){
              it.checked = states == noMark ? false :true
              it.state = states == noMark ? -1 : 1
              it.img = states == noMark ? unrelated :noMark
              it.img3 = states == noMark ? noMarkGrey :noMark
            }
         this.checkboxList.splice(k,1,it)
        }
        }
      })
    },
    // 添加依据
    addBasise () {
      let checkboxTrueList = [],arr = []
      this.checkboxList.forEach((it,i) => {
        if (it.checked) {
          checkboxTrueList.push(it)
          let obj = { id:it.id,content:it.content, type:it.type, state:it.state };
          if(it.file_url) obj.file_url = it.file_url
          // if(this.types) obj.type = +this.types
          arr.push(obj)
        }
      })
        if(arr&&arr.length>0){
            let d = {
              quasi_diagnosis_id: this.basisData.id,
              case_diagnosis_name: this.basisData.case_diagnosis_name,
              basis_array: arr
            }
            postData('train/doBasis',d).then((res) => {
              if(res){
                this.searchInput = ''
                this.close()
                this.$emit('add-basis', checkboxTrueList)
                if(this.$config.routePath(this.$route) == 'resultInspect') $UpDatedResultInspect.$emit('update-result-inspect')
                if(this.checkAudioPlay)  $allAudio.$emit('all-audio-play', {})
                this.$refs.basisMoalContainer.scrollTop = 0
              }
            })
        }else this.$Message.warning('请选择依据');
    },
    // 查询依据
    getBasis (val) {
      this.searchInput = val
      let d = val? {keywordQUERY:val} : ''
      getData('train/getBasis',d).then((res) => {
        if(res.data&&res.data.length>0){
          this.checkboxList = res.data;
          let data = this.basisData&&this.basisData.basis || ''
          this.setState(data)
          this.checkboxList2 = this.checkboxList
           let d = this.$config.setAudioList(this.$config.copy(this.checkboxList,[]))
           let da = [...d,...this.$store.state.AUDIO_LIST]
           this.SET_AUDIO_DATA(da)
        }
      })
    },
    // 搜索依据
    searchBasis (val) {
       // if(val){
       let arr2 = this.checkboxList2.filter((it) => {
        if(it.content){
         if(it.content.question) return it.content.question.includes(val);
         if(it.content.answer) return it.content.answer.includes(val);
         if(it.content.name) return it.content.name.includes(val);
        }
       })
       this.checkboxList = arr2
       // }
    },
    close () {
      this.$emit('close-basis', false)
      $allAudio.$emit('all-audio-play', {})
    },
  },
  mounted () {
    this.basisModalShow = this.basisShow
    this.basisList = this.$config.generateJSON(this.basisListKey, this.basisListVal)
  },
  updated(){
    this.basisData = this.basisData
    this.checkboxList = this.checkboxList
  }
}
</script>
