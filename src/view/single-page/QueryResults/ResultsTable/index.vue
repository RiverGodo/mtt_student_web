<template>
  <div class="results-table">
    <div class="results-table-title">{{results}}成绩查询结果</div>
    <Table class="results-table-content" :height="heights" border :columns="columns1" :data="tableData"></Table>
  </div>
</template>
<script>
import "./index.css";
import { mapState } from 'vuex'
import { getData } from '@/api/data'
export default {
  data() {
    return {
      heights:'',
      columns1: [
        {
         title:"序号",
         type: 'index',
         width: 72,
         align: 'center'
        },
        {
          title: "症状名称",
          key: "case_name",
          align: 'center'
        },
        {
          title: "时间",
          key: "last_time",
          align: 'center',
          width: 150,
        },
        {
          title: "总成绩",
          key: "total_score",
          align: 'center'
        },
        {
          title:'临床行为评价',
          width:126,
          key:'clinical_behaviour_score',
          align: 'center'
        },
         {
          title:'诊断行为评价',
          width:126,
          key:'diagnose_sbehaviour_score',
          align: 'center'
        },
         {
          title:'治疗与处置',
          key:'treat_handle_score',
          align: 'center'
        },
         {
          title:'能力与素养',
          key:'ability_accomplishment_score',
          align: 'center'
        },
         {
          title:'病历书写',
          key:'case_write_score',
          align: 'center'
        },
         {
          title:'客观题',
          key:'objective_score',
          align: 'center'
        }
      ],
      tableData: [],
      results: '考试'
    };
  },
  computed: {
    ...mapState({ scoreQuerys: state => state.think.scoreQuerys }),
    ...mapState(['SECREEN_HEIGTH'])
  },
  watch:{
    scoreQuerys(_new){
     this.getTableData(_new)
    },
    SECREEN_HEIGTH(_new){
      this.setH(_new)
    }
  },
  beforeDestroy(){
    this.getTableData = null;
    this.tableData = null;
  },
  methods: {
    getTableData(d){
      this.results = d.type == 2 ? '考试' : '练习'
      getData('train/getScore',d).then((res) => {
        if(res) this.tableData = res.data
      })
    },
    setH(_new){
      this.heights = `${ _new - 130 }px`;
      if(document.querySelector('.query-results')) document.querySelector('.query-results').style.height = _new - 60 + 'px'
    }
  },
  mounted() {
    if(this.SECREEN_HEIGTH) this.setH(this.SECREEN_HEIGTH)
  }
};
</script>
<style scoped>
 /deep/ .ivu-table-cell{
   padding: 0;
 }
</style>

