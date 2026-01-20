<template>
  <div>
    <!-- 添加拟诊-->
    <add-quasi @add-diagnosis="addDiagnosisList" :diagnosis-lists="diagnosisList" @close-diagnosis="closeDiagnosisModal" :quasis-show="addQuasiShow"></add-quasi>
    <!-- 添加依据 -->
    <add-basis :types="typeDiagnosis" :basis-show="addBasisShow" :basis-data='basisTitle' @add-basis="getAddBasis" @close-basis="closeBasisModal" />
    <Tabs @on-click="tabs" id="quasi-diagnosis-tabs" value="name1">
      <TabPane label="拟诊" name="name1">
        <div class="quasi-name1">
          <img v-if="noDiagnosisShow" class="quasi-img" :src="medicals">
          <div v-if="!noDiagnosisShow" class="diagnosis-main">
           <div v-if="diagnosisList && diagnosisList.length > 0" v-for="(it,index) in diagnosisList" :key="index">
              <div :class="it.type?`diagnosis-main-text${it.type}`:''" class="diagnosis-main-text">
               <div style="width: 80%"><span class="diagnosis-main-text-span">{{it.case_diagnosis_name}}</span></div>
               <img @click="deleteItem(index,it)" class="diagnosis-main-text-img" :src="deleteImg" />
             </div>
             <div v-if="it.basis&&it.basis.length>0" class="add-basis-list" >
              <div class="add-basis-item"  v-for="(item,index) in it.basis" :key="index">
                <span v-if="item&&item.content" :style="basisItemText" class="add-basis-item-text">
                    <Tooltip  theme="light" :content="item.content.name ? item.content.name : item.content.question + item.content.answer"
                    :max-width="basisItemTooltip" placement='bottom-start'>
                      <img class="add-basis-item-img" :src="item.state==1?noMark:(item.state==2?support:noSupport)" />
                      <span class="quasi-item-tooltip" :style="{'width': (basisItemTooltip - 60) + 'px'}"><span v-if="item.content.question&&it.type === 1"><span v-text="typeTit[it.type]"></span>：</span>
                      <span v-if="item.content.category_name">{{item.content.category_name}}：</span>
                      <span v-if="item.content.result_report_url">检查：</span>
                      <span v-if="item.content.question">{{item.content.question}}</span>
                      <span v-if="item.content.answer">{{item.content.answer}}</span>
                      <span v-if="item.content.name">{{item.content.name}}</span></span>
                    </Tooltip>
                </span>
              </div>
            </div>
             <div class="diagnosis-main-add" ref="isDiagnosisMainAdd">
                <div @click="addBasi(it)" class="diagnosis-main-add-btn"><img class="diagnosis-main-add-img" :src='addImg' />
                <span class="diagnosis-main-add-basis">添加依据</span></div>
             </div>
           </div>
          </div>
          <button :style="quasiBtnTop" @click="addQuasi" class="add-quasi-btn">添加拟诊</button>
          <diagnosis-type style="width: 100%;" v-if="!noDiagnosisShow" />
        </div>
      </TabPane>
      <TabPane label="操作记录" name="name2">
          <FindRecord @audio-play="audioPlay" :type-record="typeDiagnosis" :tab-panes="tabName" />
      </TabPane>
    </Tabs>
  </div>
</template>
<script>
import './index.css'
import medical from '_static/Icon/medical-care05.png'
import deleteImg from '_static/Icon/delete42.png'
import addImg from '_static/Icon/add14.png'
import support from '_static/Icon/16-2.png'
import DiagnosisType from './DiagnosisType/index.vue'
import { getData } from '@/api/data'
import { postData } from '@/api/postData'
import noSupport from '_static/Icon/16-4.png'
import noMark from '_static/Icon/16-3.png'
import types from '@/types'
import { mapState } from 'vuex'
import $quasi from '@/NewVue'
import $allAudio from '@/NewVue'
import AddQuasi from './AddQuasi/index.vue'
import AddBasis from './AddBasis/index.vue'
import FindRecord from './FindRecord/index.vue'
import $UpDatedResultInspect from '@/NewVue'

export default {
  components: { AddQuasi, AddBasis, FindRecord, DiagnosisType },
  props:{
    typeDiagnosis:{ ...types.PropsString() }
  },
  data() {
    return {
      noDiagnosisShow: true,
      addQuasiShow: false,
      medicals: medical,
      diagnosisList: [],
      deleteImg,
      addImg,
      basisTitle: {},
      addBasisShow: false,
      support,
      basisItemText: {},
      modalRecord: false,
      quasiBtnTop:{},
      noSupport,noMark,
      tabName:'',
      basisItemTooltip: null,
      typeTit: {1:'问诊'},
      audioIsPlay: false
    }
  },
  computed: {
    ...mapState(['SECREEN_WIDTH'])
  },
  watch:{
    noDiagnosisShow(_new){
     this.setBtnStyle(_new)
    },
    typeDiagnosis(_new){
      this.typeDiagnosis = _new
    },
    SECREEN_WIDTH(_new){
      this.getAddBasis(_new)
    },
    $route(_new,_old){
      if(_new.path.includes('/interrogation')){
         this.getAddBasis(this.SECREEN_WIDTH)
      }
    }
  },
  beforeDestroy() {
    this.getAddBasis = null;
    this.deleteItem = null;
    this.diagnosisList = []
  },
  methods: {
    audioPlay(val){
      this.audioIsPlay = val
    },
    tabs(name){
      if(name == 'name1') {
        this.getAddBasis()
        if(this.audioIsPlay) $allAudio.$emit('all-audio-play', {})
      }
      this.tabName = name
    },
    // 删除拟诊
    deleteItem(x, it){
        console.log(x, it, 'xx');
        this.$Modal.confirm({
            title: '提示',
            content: `确认删除${it.case_diagnosis_name}`,
            onOk: () => {
                this.diagnosisList.splice(x,1);
                let d = this.$config.copy(this.diagnosisList,[])
                if(d.length>0) d.map((it) => it.basis = JSON.stringify(it.basis))
                postData('train/doQuasiDiagnosis',{diagnosis_array: JSON.stringify(d)}).then((res)=>{
                    if(res.res_code){
                        this.$Message.success('已删除');
                        this.getList()
                        this.noDiagnosisShow = this.diagnosisList&&this.diagnosisList.length>0?false:true
                        if(this.$config.routePath(this.$route) == 'resultInspect') $UpDatedResultInspect.$emit('update-result-inspect')
                    }
                })
            },
        })
    },
    setBtnStyle(val){
      this.quasiBtnTop = val ? {'top':'4.56rem'}: {'bottom':'2rem'}
    },
    // 添加依据 设置依据的Tooltip最大宽度
    getAddBasis (wid) {
      let w = wid || this.SECREEN_WIDTH;
      if(w){
        let d = w*.21 > 300 ? 300 : w*.21
        this.basisItemTooltip = d - 10
        if(d) this.basisItemText = { 'width': `${d - 20}px` }
      }
      this.getList()
    },
    closeDiagnosisModal () {
      this.addQuasiShow = false
    },
    closeBasisModal () {
      this.addBasisShow = false
    },
    addQuasi () {
      this.addQuasiShow = true
    },
    addDiagnosisList (val) {
      this.getList()
      this.noDiagnosisShow = false
      this.quasiBtnTop = {'bottom':'2.2rem'}
    },
    addBasi (val) {
      this.basisTitle = val
      this.addBasisShow = true
    },
    // 查询拟诊
    getList(){
      // getData('train/getQuasiDiagnosis').then((res) => {
      //   if(res){
      //     this.diagnosisList = res.data
      //      if(res.data&&res.data.length>0) {
      //        this.diagnosisList.map((it) => {
      //         if(it.basis) it.basis = JSON.parse(it.basis)
      //       })}
      //       //
      //     //   this.diagnosisList = this.diagnosisList.sort(function(a,b){
      //     //     return a.type - b.type
      //     //   })
      //     this.noDiagnosisShow = this.diagnosisList&&this.diagnosisList.length>0?false:true
      //   }
      // })
    }
  },
  mounted (){
    this.getAddBasis(this.SECREEN_WIDTH)
    this.noDiagnosisShow = this.diagnosisList&&this.diagnosisList.length>0?false:true
    this.setBtnStyle(this.noDiagnosisShow)
  }
}
</script>

<style scoped>
    .tooltip-hidden{
        overflow: hidden;
    }
    /deep/ .ivu-tabs-nav-prev:before{
        display: none;
    }
    /deep/ .ivu-tabs-nav-next:before{
        display: none;
    }
</style>
