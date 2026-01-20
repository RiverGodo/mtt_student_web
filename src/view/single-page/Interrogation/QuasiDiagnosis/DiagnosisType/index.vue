<template>
  <div>
   <div class="diagnosis-type">
        <div class="diagnosis-type-content"  v-for="(it,index) in diagnosisList" :key="index">
          <span  :style="{'background':it.background}" class="add-diagnosis-circular"></span>
          <span class="add-diagnosis-text">{{it.text}}</span>
        </div>
      </div>
  </div>
</template>
<script>
import '_c/SearchInquiring/index.css'
import './index.css'
export default {
  data() {
    return {
      diagnosisList:[],
      diagnosisListKey: ['background', 'text'],
      diagnosisListVal: [['#A876F9', '主要诊断'], ['#FFA003', '次要诊断'], ['#0AC7E6', '鉴别诊断']]
    }
  },
  mounted () {
      this.diagnosisList = this.$config.generateJSON(this.diagnosisListKey, this.diagnosisListVal)
  }
}
</script>
