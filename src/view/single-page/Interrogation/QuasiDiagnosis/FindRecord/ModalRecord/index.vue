<template>
    <Modal v-model="modalRecord" footer-hide :mask-closable=false width="700" :styles="{top: '3.6rem', height: '12rem'}" @on-cancel="close">
        <div slot="header">问诊记录</div>
        <div class="record-content">
            <div class="record-content-box-time">{{recordVal.create_time2}}</div>
            <div class="record-content-box" v-if="recordVal.content" v-for="(item, index) in recordVal.content" :key="index">
                <div class="record-content-box-say" >
                       <img class="record-content-box-said-img" :src="userImg" alt="">
                       <div class="record-content-box-said-essay">{{item.question}}</div>
                    </div>
                  <div class="record-content-box-say" >
                    <img class="record-content-box-said-img" :src="doctorImg" alt="">
                    <div class="record-content-box-said-essay">{{item.answer}}</div>
                 </div>
            </div>
        </div>
    </Modal>
</template>

<script>
import './index.less'
import imgUrl from '_conf/media'
export default {
  name: 'index',
  data () {
    return {
      modalRecord: false,
      userImg: JSON.parse(localStorage.getItem('USERINFO')).img_url,
      //  doctorImg: imgUrl+JSON.parse(localStorage.getItem('InterrogationName')).patient_head_portrait_url
      doctorImg: JSON.parse(localStorage.getItem('InterrogationName')).patient_head_portrait_url
    }
  },
  props: {
    recordModalShow: Boolean,
    recordVal: Object
  },
  methods: {
    close () {
      this.modalRecord = false
      this.$emit('childrenRecord', this.modalRecord)
    }
  },
  watch: {
    recordModalShow: function (_new) {
      this.modalRecord = _new
    },
    recordVal(_new){
     this.recordVal = _new
    }
  }
}
</script>

<style lang='less' scoped>
     /deep/ .ivu-modal{
       overflow: hidden;
     }
    /deep/ .ivu-modal-header{
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;font-family: PingFangSC-Regular;
        font-size: 0.4rem;
        color: #474C63;
        padding: 0.42rem 0.32rem;
    }
    /deep/ .ivu-modal-body{
        height: 10.76rem;
        overflow: hidden;
        overflow-y: auto;
    }
</style>
