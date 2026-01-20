<template>
  <Modal v-model="modal1" :mask-closable="false" :footer-hide= "true" width="700"
        class="modal1"
        @on-cancel="cancel">
        <div class="modal-title">{{headTitle}}</div>
        <div class="modal-body">
          <img style="width:231px;height: 380px;" src="../../../static/img/doctor.png">
          <div class="modal-content">
            <p v-if="tips" class="modal-text">{{tips}}</p>
            <!-- <p v-else class="modal-text-hide"></p> -->
            <Divider class="modal-line1" />
            <div class="modal-list">
              <div class="list-item" v-for="(it,index) in list" :key="index">
                <img class="list-img" :src="it.img">
                <p class="list-text">{{it.title}}：{{it.num}}项</p>
              </div>
            </div>
            <Divider class="modal-line2" />
            <div class="foot-btn">
              <Button  @click="ok" class="modal-btn1">{{btnTit}}</Button>
              <Button  @click="end" class="modal-btn1 end-modal-btn">{{btnTit2}}</Button>
            </div>
          </div>
        </div>
    </Modal>
</template>
<script>
import types from '@/types'
import Interrogation from '_static/exam-icon/Interrogation.png'
import ReVisitExam from '_static/exam-icon/re-visit-exam.png'
import Diagnosis from '_static/exam-icon/diagnosis.png'
import PhysicalExam from '_static/exam-icon/physical-exam.png'
import DispositionTreatment from '_static/exam-icon/disposition-treatment.png'
import { getData } from '@/api/data'
import { postData } from '@/api/postData'
export default {
  props: {
    show: types.PropsBoolean(),
    title: types.PropsString(),
    node_time: types.PropsString(),
    accumulated_time: types.PropsNumber(),
  },
  data () {
    return {
      modal1: this.show,
      headTitle: '',
      tips: '',
      btnTit: '',
      btnTit2: '',
      type: false,
      list: [
       {
          title: '问诊',
          num: 0,
          img: Interrogation
       },
       {
          title: '体格检查',
          num: 0,
          img: PhysicalExam
       },
       {
          title: '辅助检查',
          num: 0,
          img: ReVisitExam
       },
       {
          title: '诊断',
          num: 0,
          img: Diagnosis
       },
       {
          title: '处置治疗',
          num: 0,
          img: DispositionTreatment
       }
      ]
    }
  },
  watch:{
    show(_new){
      this.modal1 = _new
      if(_new) {
        this.getRes()
        this.type = this.title === '练习'
        this.setInit(this.type)
      }
    }
  },
  methods: {
    ok(){
      this.cancel()
    },
    setInit(t){
      this.headTitle = t ? '是否结束练习？' : '是否提交病例？';
      this.tips = t ? '' : '提交后不可修改，请检查后提交';
      this.btnTit = t ? '我再想想' : '返回检查'
      this.btnTit2 = t ? '进入下一诊疗' : `继续${this.title}`
    },
    cancel(){
      this.modal1 = false;
      this.$emit('close')
    },
    end(){
      postData('/v1/exercise/getNode',{type:parseInt(localStorage.getItem('DOTYPE'))}).then(res => {
        if(res.res_code == 1) {
          let accumulated_time = parseInt((new Date().getTime() - parseInt(res.data.node_time) + res.data.accumulated_time)/1000)
          postData('/v1/exercise/submitExercise', {accumulated_time}).then((res) => {
            if(res.res_code==1){
              this.cancel()
              if(this.type) localStorage.setItem('EXERCIENDSESCORE', res.data.score)
              localStorage.setItem('ENDTIME',res.data.use_time)
              localStorage.setItem('CASEDIAGOSIS', res.data.case_diagnosis_id)
              // if(this.title == '考试') this.$router.replace({path: '/end-exam'})
              // if(this.title == '作业') this.$router.replace({path: '/end-task'})
              if(this.type) this.$router.replace({path: '/end-exercise'})
              else {
                let name = this.title == '考试' ? 'exam-case' : 'task-case'
                let id = JSON.parse(localStorage.getItem('CASEITEM')).id
                this.$router.replace({ name, query: { id }})
              }
            }
          })
        }
      })
    },
    getRes(){
      postData('/v1/exercise/getInfoCount').then((res) => {
        if(res){
          let d = res.data
          this.list[0].num = d.inquire_count
          this.list[1].num = d.physical_count
          this.list[2].num = d.assistant_count
          this.list[3].num = d.quasi_diagnose_count
          this.list[4].num = d.treatment_count
        }
      })
    }
  }
}
</script>
<style scoped lang="less">
@import './index.less';

</style>
