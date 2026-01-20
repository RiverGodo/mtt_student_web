<template>
    <Modal v-model="iconShow" :z-index="9999" footer-hide :mask-closable=false :width="width" :class="iconVal.result_media_type == 'None' ? 'media-typen' : 'media-type'" :styles="{'top':`${picture ? '9.8%' : '13.7%'}`}" @on-cancel="close">
        <div slot="header" v-if="iconVal" class="icon-modal-title">查看</div>
        <!-- <div v-if="iconVal.content.result_report_url&&iconVal.content.result_report_url.length>0" style="text-align: center">
           <div class="icon-modal-main" v-for="(t,index) in iconVal.content.result_report_url" :key="index">
              <div class="icon-modal-main-text" v-text="t.type=='imgage'?'影像':'报告单'"></div>
              <img class="icon-modal-img" :src="imgUrl+t.url"/>
            </div>
        </div> -->
        <div v-if="iconVal.result_media_type == 'None'" class="media-type-none">
           <p class="none-name">检查名称： {{iconVal.name}}</p>
           <p class="none-text">检查结果： {{iconVal.result_text}}</p>
        </div>
        <div v-if="iconVal.result_media_type == 'Picture'">
           <div v-if="iconVal.hasOwnProperty('detail')&&iconVal.detail.length>0" class="icon-modal-content picture-main">
            <div v-for="(t,i) in iconVal.detail" :key="i">
               <div v-if="t.result_media_url">
                  <p class="picture-title" v-text="handleTitle(t,i)"></p>
                  <img class="picture-img" :src="imgUrl+t.result_media_url"/>
               </div>
            </div>
           </div>
           <div v-else class="icon-modal-main icon-modal-content" >
              <img class="icon-modal-img" :src="imgUrl+iconVal.result_media_url"/>
           </div>
        </div>
        <div v-if="iconVal.type == 'ExaminationReport'">
           <div v-if="iconVal.detail&&iconVal.detail.length>0" class="icon-modal-main icon-modal-content" >
              <ExaminationReport :tableHeight="580" :tableData="iconVal.detail"></ExaminationReport>
           </div>
        </div>
        <div v-if="iconVal.type=='ImageData'&&iconVal.detail&&iconVal.detail.length>0" class="image-data" >
          <img style="width:1000px" :src="'http://sfile.9mededu.com/mtt/Data/main/Cases/'+iconVal.detail[0].report" alt="">
          <!-- <iframe  class="image-data-iframe" :src='fileUrl+iconVal.detail[0].report' width='100%' height='100%' frameborder='1' /> -->
        </div>
        <div v-if="iconVal.result_media_type == 'Video'">
           <div class="icon-modal-main icon-modal-content" >
              <video controls class="icon-modal-img" :src="imgUrl+iconVal.result_media_url" ></video>
           </div>
        </div>
    </Modal>
</template>

<script>
import './index.css'
import imgUrl from '_conf/media'
import types from '@/types'
import tableMixins from '_c/examination-report/table-mixins'
import fileUrl from '_conf/officeapps'
export default {
  mixins: [tableMixins],
  name: 'index',
  props: {
    picture: Boolean,
    iconModalShow: Boolean,
    iconVal: Object
  },
  data () {
    return {
      iconShow: false,
      typeShow: false,
      imgUrl, fileUrl,
    }
  },
  computed: {
    width(){
      return this.iconVal.result_media_type == 'None' ? 700 : 1000
    },
  },
  methods: {
    close () {
      this.$emit('close-modal', this.iconShow)
    },
    handleTitle(t,i){
      return this.$config.handleTitle(t,i)
    },
  },
  watch: {
    iconModalShow(_new){
      this.iconShow = _new
    },
    iconVal(_new){
      console.log(_new)
      // if(_new.content.result_report_url)  _new.content.result_report_url = JSON.parse(_new.content.result_report_url)
      this.iconVal = _new
    }
  }
}
</script>

<style scoped lang="less">
    /deep/ .ivu-modal-header{
        border: none;
    }
    .media-type{
       /deep/.ivu-modal-body{
        height: 12rem;
      }
    }
    .media-typen{
       /deep/ .ivu-modal-body{
        height: auto;
      }
    }
    /deep/ .ivu-modal-body{
        overflow: hidden;
        overflow-y: auto;
        padding: 0;
    }
    .image-data{
      position: absolute;
      top: 1.24rem;
      width: 100%;
      overflow: scroll;
      height: 12.7rem;
      text-align: center;
    }
    .image-data-iframe{
      position: relative;
      top: -1.1rem;
      left: -0.04rem;
    }
    .picture-title{
      width: 100%;
      font-family: PingFangSC-Regular;
      font-size: 0.32rem;
      color: #474C63;
      letter-spacing: 0;
      text-align: center;
      height: 0.44rem;
      line-height: 0.44rem;
    }
    .picture-main{
     width: 100%;
     padding-left: 10%;
     padding-right: 10%;
    }
    .picture-img{
      max-width: 11.18rem;
      width: 100%;
      height: 100%;
      margin:0.22rem auto;
    }
    .media-type-none{
      padding: 0.6rem 1.2rem 1.2rem 1.2rem;
    }
    .none-name, .none-text{
      width: 100%;
      font-family: PingFangSC-Regular;
      font-size: 0.32rem;
      color: #474C63;
      letter-spacing: 0;
      height: 0.44rem;
      line-height: 0.44rem;
      margin-top: 0.4rem;
    }
</style>
