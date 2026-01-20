<template>
  <div class="rule">
    <div class="score-title">{{title}}得分规则</div>
    <div class="rule-main">
      <div class="rule-text">
       <p> 诊疗表现主要从5个维度去评估，其中：</p>
       <p><B>系统性：</B> 完成有效项越多，评分越高</p>
       <p><B>精准性：</B> 选择的无效项越多，评分越低</p>
       <p><B>逻辑性：</B> 诊断/鉴别诊断依据充分且准确，评分越高（多做扣分）</p>
       <p><B>敏捷性：</B> 完成有效项越多，耗时越短，评分越高</p>
       <p><B>经济性：</B> 完成关键项越多，花费越少，评分越高</p>
      </div>
      <div class="rule-img">
        <img class="rule-image" src="../../../../../static/img/rule.png" />
      </div>
    </div>
  </div>
</template>
<script>
import types from '@/types'
export default {
  props: {
    type: types.PropsBoolean(),
  },
  computed: {
    title(){
      return this.type ? '考试' : '作业'
    }
  }
}
</script>
<style scoped lang="less">
@import './index.less';
</style>
