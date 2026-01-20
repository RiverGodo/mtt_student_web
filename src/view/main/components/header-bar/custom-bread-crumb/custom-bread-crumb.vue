<template>
    <div class="custom-bread-crumb">
        <div class="custom-bread-crumb-title">
       <span class="header-logo" @click="backHome">
           <img class="header-logo-img" :src="logo" alt="">
         <span class="header-title">{{clinicalTitle}}</span>
       </span>
            <div class="custom-bread-crumb-clinical" v-if="clinicalTitle">学生版</div>
        </div>
    </div>
</template>
<script>
  import { mapState } from 'vuex'
  import './custom-bread-crumb.less'
  import logo from '_static/Icon/logo.png'

  export default {
    name: 'customBreadCrumb',
    data(){
      return{
        logo,
      }
    },
    computed: {
      ...mapState({clinicalTitle: state => state.think.clinicalTitle}),
    },
    methods:{
      backHome(){
        this.$router.push({path:'/home'})
      },
    },
    mounted () {
      this.$nextTick(() => {
        this.$store.commit('clinicalTit',this.$clinicalTitle)
      })
    }
  }
</script>
