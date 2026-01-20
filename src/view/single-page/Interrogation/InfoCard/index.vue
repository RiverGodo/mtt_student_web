<template>
    <div @click="close" class="info-card-box">
        <Tooltip class="info-card" :always='always' placement="top">
            <div class="interrogation-card" slot="content">
                <img class="interrogation-card-list-img img80" :src="doctor.patient_head_portrait_url">
                <div class="interrogation-card-list-p">
                    <h3 class="interrogation-card-list-name">{{doctor.patient_name}}</h3>
                    <p class="interrogation-card-list-sex">
                        <span>{{doctor.sex}}</span> |
                        <span>{{doctor.patient_nation}}</span> |
                        <span>{{doctor.patient_age}}</span></p></div>
                <div class="interrogation-card-case-flex">
                    <div :class="doctor.degree?`chat-card-case${doctor.degree}`:'chat-card-case0'"
                         class="interrogation-card-case">症状
                    </div>
                    <span class="interrogation-card-title">{{doctor.symptom}}</span></div>
            </div>
        </Tooltip>
        <span>&nbsp;</span>
    </div>
</template>
<style scoped lang="less">
    @import './index.css';
    .info-card-box{
        /deep/.ivu-tooltip-popper[x-placement^="top"] /deep/.ivu-tooltip-arrow{
            bottom: 0;
            border-width: 0.2rem 0.2rem 0 !important;
            border-top-color:#fff !important;
        }
    }
</style>
<script>
  import types from '@/types'

  export default {
    props: {
      doctor: {
        ...types.PropsObject()
      }
    },
    data() {
      return {
        always: true
      }
    },
    watch: {
      always(_news) {
        this.always = _news
      }
    },
    methods: {
      close() {
        this.always = false
        this.$emit('close', false)
      }
    }
  }
</script>
