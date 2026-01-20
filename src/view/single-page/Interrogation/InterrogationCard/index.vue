<template>
    <div @mouseenter="show" @mouseleave="close" v-if="doctorShowCard">
        <Card class="head-portrait-card">
            <img class="interrogation-card-list-img img80" :src="doctor.patient_head_portrait_url" alt="">
            <div class="interrogation-card-list-p">
                <h3 class="interrogation-card-list-name">{{doctor.patient_name}}</h3>
                <p class="interrogation-card-list-sex">
                    <span>{{doctor.sex}}</span> |
                    <span>{{doctor.patient_nation}}</span> |
                    <span>{{doctor.patient_age}}</span>
                </p>
            </div>
            <div class="interrogation-card-case-flex">
                <div :class="doctor.degree?`chat-card-case${doctor.degree}`:'chat-card-case0'" class="interrogation-card-case">症状</div>
                <span class="interrogation-card-title">{{doctor.symptom}}</span></div>
        </Card>
    </div>
</template>
<script>
  import '../InfoCard/index.css'
  import './index.css'
  import types from '@/types'
  import imgUrl from '_conf/media'
  export default {
    props: {
      doctor: {
        ...types.PropsObject()
      },
      doctorShow: {
        ...types.PropsBoolean()
      }
    },
    data() {
      return {
        doctorShowCard: false,
        imgUrl
      }
    },
    watch: {
      doctorShow(_new) {
        this.doctorShowCard = _new
      }
    },
    methods: {
      close() {
        this.$emit('close', false)
      },
      show() {
        this.$emit('close', true)
      }
    },
    mounted() {
    }
  }
</script>
