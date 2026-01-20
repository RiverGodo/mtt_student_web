<template>
  <div class="examination-result" :style="widths">
    <!-- <unscramble type-title="辅助检查解读" :unscramble-show="modalShow" @close-modal="closeMod" /> -->
     <img @click="close" class="examination-result-close" :src="x" />
     <h3 class="exam-image-tilte"> 检查项：{{examination.name}}</h3>
     <div v-if="examination.type=='ExaminationReport'&&examination.detail&&examination.detail.length>0">
        <ExaminationReport :tableHeight="tableHeight" :tableData="examination.detail"></ExaminationReport>
     </div>
     <div v-if="examination.type=='ImageData'&&examination.detail&&examination.detail.length>0" class="image-data" :style="fileHeights">
       <img style="width:1000px;text-align:center" :src="'http://sfile.9mededu.com/mtt/Data/main/Cases/'+examination.detail[0].report" alt="">
        <!-- <iframe  class="image-data-iframe" :src='fileUrl+examination.detail[0].report' width='100%' height='100%' frameborder='1' /> -->
     </div>
     <div v-if="examination.result_text" class="exam-image-tilte exam-image-text">
       检查结果：{{examination.result_text}}
     </div>
     <!-- <Tabs id="examination-result-tabs" value="name1" >
        <TabPane v-for="it in list" :key="it.tabName" :label="it.label" :name="it.tabName">
          <div class="exam-image-content" :style="heights">
            <h3 class="exam-image-tilte"> 检查结果：{{examination.name}}</h3>
            <div class="exam-image-item" :style="fileHeights"> -->
              <!-- <div class="exam-image" v-html="fileUrl+it.result_report_url" /> -->
              <!-- <div v-html="text"></div> -->
            <!-- </div> -->
            <!-- <div v-if="it.tabName==='name1'" class="examination-unscramble">
              <h3>诊断后需要输入您的解读</h3>
               <Button class="checked-items-btn-check" @click="unscramble" type='primary'>解读</Button>
            </div> -->
          <!-- </div>
        </TabPane>
    </Tabs> -->
  </div>
</template>
<script>
// import Unscramble from '_c/Unscramble/index'
import types from '@/types'
import x from '_static/Icon/x.png'
import imgUrl from '_conf/media'
import fileUrl from '_conf/officeapps'
import { mapState } from 'vuex'
import tableMixins from '_c/examination-report/table-mixins'
export default {
  mixins: [tableMixins],
  // components:{ Unscramble },
  props:{
      examination:{...types.PropsObject()}
  },
  data () {
    return {
      modalShow:false,x,
      heights:{},
      fileHeights: {},
      widths:{},
      fileUrl,imgUrl,
      text: '<PropertyValue Property="Abbreviation">TP</PropertyValue>',
      list:[],
      tableHeight: null,
    }
  },
  computed: {
    ...mapState(['SECREEN_WIDTH','SECREEN_HEIGTH'])
  },
  watch: {
    SECREEN_HEIGTH(_new){
      this.setH()
    }
    // SECREEN_WIDTH(_new){
    //   this.setW(_new)
    // }
  },
  methods: {
    closeMod(val){
      this.modalShow = val
    },
    close(){
      this.$emit('close',false)
    },
    unscramble(){
      this.modalShow = true
    },
    //处理检查结果的 影像/报告单
    setList(){
      // this.examination.result_report_url = this.examination.result_report_url.replace(/\\/g,"\/");
      // this.list = [this.examination]
      // this.list = JSON.parse(this.examination.result_report_url);
      // if(this.list&&this.list.length>0){
      //   this.list.map((it,k) => {
      //     it.tabName = `name${k+1}`,
      //     it.label = it.type === 'imgage' ? '影像' :'报告单'
      //     it.url = imgUrl + it.url
      //   })
      // }
    },
    setH(){
      if(this.SECREEN_HEIGTH) {
        this.tableHeight = this.SECREEN_HEIGTH - 117
        // this.heights = {'height': this.SECREEN_HEIGTH - 165 +'px'}
        this.fileHeights = {'height': this.SECREEN_HEIGTH - 80 +'px'}
      }
    },
    setW(wid){
      let w = wid*.21 > 300 ? wid - 620 : wid*.58 - 20 
      this.widths = {'width':`${w}px`}
    },
  },
  mounted () {
    this.setH()
    this.setList();
    // if(this.SECREEN_WIDTH) this.setW(this.SECREEN_WIDTH)
  }
}
</script>
<style lang="less" scoped>
@import './index.css';
.image-data{
  position: absolute;
  top: 0.74rem;
  width: 100%;
  overflow: scroll;
  text-align: center;
}
.image-data-iframe{
  position: relative;
  top: -1.1rem;
  left: -0.04rem;
}
</style>

