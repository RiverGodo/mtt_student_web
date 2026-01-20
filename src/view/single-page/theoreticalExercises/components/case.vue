<template>
  <div class="case_wrapper" :style="{width:width}" @click="toTheoreticalExercise">
    <div class="case_title">
      <span class="tag" :style="{ background: getDegreeInfo.background }">{{
        getDegreeInfo.name
      }}</span>
      <div class="title">{{ casedata.symptom }}</div>
    </div>
    <div class="case_info">
      <img class="case_info_left" :src="casedata.patient_head_portrait_url" alt="" />
      <div class="case_info_right">
        <div class="case_info_right_name">{{ casedata.patient_name }}</div>
        <div class="case_info_right_detail">
          {{ getPatientInfo }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
const degreeInfo = [
  {
    background: "",
    name: "",
  },
  {
    background: "#74C818",
    name: "简单",
  },
  {
    background: "#FFA003",
    name: "适中",
  },
  {
    background: "#FF5900",
    name: "困难",
  },
];
import {mapState} from 'vuex'
export default {
  name: "caseItem",
  
  props: {
    casedata: {
      type: Object,
      default: () => {
        return {
          id: null,
          symptom: null,
          degree: null,
          patient_name: null,
          patient_gender: null,
          patient_age: null,
          patient_head_portrait_url: null,
          patient_nation: null,
        };
      },
    },
    width:{
      type:String,
      default:0
    }
  },
  methods: {
    toTheoreticalExercise() {
      console.log("去理论练习");
      this.$router.push({
        path: "theoretical-exercise-before",
        query: {
          case_id: this.casedata.id,
        },
      });
    },
  },
  computed: {
    ...mapState(['SECREEN_WIDTH']),
    getDegreeInfo() {
      let obj = {};
      switch (this.casedata.degree) {
        case 1:
          obj = degreeInfo[1];
          break;
        case 2:
          obj = degreeInfo[2];
          break;
        case 3:
          obj = degreeInfo[3];
          break;
        default:
          obj = degreeInfo[0];
          break;
      }
      return obj;
    },
    getPatientInfo() {
      let str = ``;
      if(this.casedata.patient_gender && this.casedata.patient_gender == 1 ){
        str += "男"
      }
      if(this.casedata.patient_gender && this.casedata.patient_gender == 2 ){
        str += "女"
      }
      this.casedata.patient_nation
        ? (str += ` | ${this.casedata.patient_nation}`)
        : "";
      this.casedata.patient_age
        ? (str += ` | ${this.casedata.patient_age}`)
        : "";
      return str;
    },
    getNum(){
      let num = Math.floor(this.SECREEN_WIDTH / 286)
      return `calc(${100/num}% - 13px)`
    }
  },
};
</script>

<style lang="less" scoped>
.case_wrapper {
  margin-left: 13px;
  margin-top: 13px;
  padding: 12px;
  width: 260px;
  height: 140px;
  background: #ffffff;
  border-radius: 4px;
  cursor: pointer;
  .case_title {
    display: flex;
    align-items: flex-start;
    .tag {
      flex-shrink: 0;
      margin-top: 4px;
      width: 32px;
      font-size: 14px;
      color: #ffffff;
      border-radius: 2px;
      text-align: center;
    }
    .title {
      margin-left: 5px;
      font-size: 18px;
      color: #333333;
      font-weight: bold;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
    }
  }
  .case_info {
    display: flex;
    margin-top: 9px;
    .case_info_left {
      width: 80px;
      height: 80px;
    }
    .case_info_right {
      padding-left: 12px;
      .case_info_right_name {
        font-size: 14px;
        font-weight: bold;
        color: #333333;
      }
      .case_info_right_detail {
        margin-top: 5px;
        font-size: 12px;
        color: #333333;
      }
    }
  }
}
</style>