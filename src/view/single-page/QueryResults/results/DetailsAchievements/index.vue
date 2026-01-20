<template>
  <div class="details-achievements">
    <h3 class="details-title">症状/症状</h3>
    <Input prefix="ios-search" class="case-search" v-model="caseSearch" placeholder="请输入症状关键字"  />
    <h3 class="details-title">分数筛选</h3>
    <Select class="case-select" v-model="caseSelect">
        <Option v-for="item in fraction" :value="item" :key="item">{{ item}}</Option>
    </Select>
    <h3 class="details-title">时间筛选</h3>
    <DatePicker v-model="times" type="datetimerange" @on-change="timey" format="yyyy-MM-dd HH:mm" :transfer=true placeholder="不限" class="details-datatime"></DatePicker>
    <Button class="details-title-btn" @click="query" type="primary">查询</Button>
  </div>
</template>
<script>
import './index.css'
import '../../../ThinkingTraining/ThinkingLeft/index.css'
export default {
  data () {
    return {
      times: [],
      caseSelect: '不限',
      caseSearch: '',
      fraction: ['不限','0-60','60-80','80-100']
    }
  },
  methods: {
    timey(val){
     this.times = val
    },
    query(){
      let d = {
        case_keyword:this.caseSearch,
        start_time:this.times[0],
        end_time:this.times[1]
      }
      if(this.caseSelect !== '不限'){
        d.score = this.caseSelect
      }
      this.$emit('screen',d)
    }
  }
}
</script>
<style scoped>
/deep/ .ivu-input{
  height: 0.84rem;
  font-size: 0.32rem
}
/deep/ .ivu-input-icon{
   height: 0.84rem;
   line-height: 0.84rem;
}
</style>

