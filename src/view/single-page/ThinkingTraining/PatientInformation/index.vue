<template>
      <Modal :styles="{'top':'20%'}" width="600" class="patient-modal" ref="patientInfoModal" v-model="patientInfoShow"
        @on-ok="ok" :footer-hide="footerHide" @on-cancel="cancel">
        <p class="patient-modal-title">{{cases}}</p>
        <Divider class="patient-divider" />
        <div class="patient-modal-main">
          <div class="patient-modal-Left">
            <img class="patient-modal-left-img" v-if="patientData.name" :src="patientData.patient_head_portrait_url" alt="" />
            <h3 class="patient-modal-left-name">{{patientData.patient_name}}</h3>
            <Divider class="patient-left-divider" />
            <div class="patient-left-info">
              <div class="patient-left-item"><span>性别：{{patientData.sex}}</span></div>
              <div class="patient-left-item"><span>民族：{{patientData.patient_nation}}</span></div>
              <div class="patient-left-item"><span>年龄：{{patientData.patient_age}}</span></div>
            </div>
          </div>
          <div class="patient-modal-content">
              <div class="patient-content-item"><span class="patient-content-tilte">症状症状：</span><span class="patient-content-details">{{patientData.symptom}}</span></div>
              <div class="patient-content-item"><span class="patient-content-tilte">就诊时间：</span><span class="patient-content-details">{{patientData.case_date}}</span></div>
              <div class="patient-content-item"><span class="patient-content-tilte">婚姻状态：</span><span class="patient-content-details">{{patientData.patient_marital_status}}</span></div>
              <div class="patient-content-item"><span class="patient-content-tilte">联系电话：</span><span class="patient-content-details">{{patientData.patient_contact}}</span></div>
              <div class="patient-content-item"><span class="patient-content-tilte">常住地址：</span><span class="patient-content-details">{{patientData.patient_addr}}</span></div>
              <div class="patient-content-item"><span class="patient-content-tilte">付款方式：</span><span class="patient-content-details">{{patientData.patient_pay_pattern}}</span></div>
              <div class="patient-content-item"><span class="patient-content-tilte">病情描述：</span><span class="patient-content-details">{{patientData.name}}</span></div>
          </div>
        </div>
    </Modal>
</template>
<script>
import './index.css'
import types from '@/types'
import headPortrait from '_static/Icon/headPortrait120.png'
import imgUrl from '_conf/media'

export default {
  props: {
    patientShow: {
      ...types.PropsBoolean()
    },
    patientData:{
      ...types.PropsObject()
    }
  },
  watch: {
    patientShow (_new) {
      this.patientInfoShow = _new
    }
  },
  data () {
    return {
      patientInfoShow: false,
      cases: '患者信息',
      footerHide: true,
      headPortrait, imgUrl
    }
  },
  beforeDestroy(){
    this.$refs.patientInfoModal = null
  },
  methods: {
    cancel () {
      this.patientInfoShow = false
      this.$emit('close', false)
    },
    ok () {
      this.cancel()
    }
  },
  mounted () {
    this.patientInfoShow = this.patientShow
  }
}
</script>
