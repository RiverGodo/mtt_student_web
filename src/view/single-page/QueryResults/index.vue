<template>
  <div class="query-results">
    <h3 class="query-results-title">{{cases}}</h3>
    <think-row type="query-results">
        <!-- tabs  考试成绩/练习成绩 -->
        <results  slot='left' />
        <!-- 成绩查询表格 -->
        <ResultsTable slot="main" />
    </think-row>
  </div>
</template>
<script>
import './index.css'
import ThinkRow from '_c/ThinkingRow/index.vue'
import results from './results/index'
import ResultsTable from './ResultsTable/index'
export default {
  components:{ ThinkRow , results , ResultsTable },
  data () {
    return {
      cases: '查询成绩'
    }
  }
}
</script>
