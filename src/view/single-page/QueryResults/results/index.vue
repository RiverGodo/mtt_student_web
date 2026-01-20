<template>
    <Tabs @on-click="resultsTabs" id="results-tabs" value="name2">
        <TabPane label="考试成绩" name="name2">
          <details-achievements @screen="screen2"/>
        </TabPane>
        <TabPane label="练习成绩" name="name1">
          <details-achievements @screen="screen1"/>
        </TabPane>
    </Tabs>
</template>
<script>
import './index.css'
import DetailsAchievements from './DetailsAchievements/index.vue'
export default {
  components:{ DetailsAchievements },
  data () {
    return {
      data2:{},
      data1:{}
    }
  },
  methods: {
    //切换查询数据 
    resultsTabs(name){
     let _d = {}
     if(name === 'name2') {
        this.data2.type = 2
        _d = this.data2
     }else{
        this.data1.type = 1
        _d = this.data1
     }
     this.$store.commit('SCOREQUERY', _d)
    },
    //处理考试成绩、练习成绩的 查询数据 
    screens(v,n){
      let d = {...v}
      d.type = n;
      if( n == 2 ) this.data2  = d;
      else this.data1 = d;
      this.$store.commit('SCOREQUERY',d)
    },
    screen2(val){
      this.screens(val,2)
    },
    screen1(val){
      this.screens(val,1)
    }
  },
  mounted () {
    this.$store.commit('SCOREQUERY',{type:2})
  }
}
</script>
<style scoped>
/deep/ .ivu-tabs-nav-next{
  display: none;
}
/deep/ .ivu-tabs-nav-prev{
  display: none;
}
/deep/ .ivu-tabs-nav .ivu-tabs-tab{
  margin-right: 0;
}
</style>

