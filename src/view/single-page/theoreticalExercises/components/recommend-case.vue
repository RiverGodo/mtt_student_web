<template>
  <div class="recommend_case" @click="changeCase">
    <img class="recommend_case_img" :src="casedata.patient_head_portrait_url" alt="" />
    <div class="recommend_case_right">
      <div class="recommend_case_right_title">
        <span class="degree" style="background: red">困难</span>
        <div class="title">
          <!-- <span>{{casedata.symptom}}</span> -->
          {{ casedata.symptom }}
        </div>
      </div>
      <div class="recommend_case_right_detail">
        <div class="detail">
          <div class="name">{{ casedata.patient_name }}</div>
          <div class="info">{{ getPatientInfo }}</div>
        </div>
        <div class="tag">
          <!-- <img class="tag_img" :src="recommend_putong" alt="" /> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import recommend_putong from "_static/Icon/recommend_putong.png";
export default {
  name: "recommendCase",
  props: {
    casedata: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  data() {
    return {
      recommend_putong,
    };
  },
  computed: {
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
  },
  methods:{
    changeCase(){
      this.$router.push({
        path:"theoretical-exercise-before",
        query:{
          case_id:this.casedata.id
        }
      })
    }
  }
};
</script>

<style lang="less" scoped>
.recommend_case {
  display: flex;
  padding: 10px;
  width: 350px;
  height: 104px;
  background: #fff;
  cursor: pointer;
  .recommend_case_img {
    flex-shrink: 0;
    width: 80px;
    height: 80px;
  }
  .recommend_case_right {
    width: 100%;
    padding-left: 10px;
    .recommend_case_right_title {
      display: flex;
      align-items: center;
      .degree {
        font-size: 14px;
        color: #ffffff;
        border-radius: 2px;
        padding: 0 0.2em;
      }
      .title {
        // display: flex;
        // align-items: center;
        margin-left: 5px;
        font-size: 18px;
        color: #333333;
        font-weight: bold;
        overflow: hidden;
        text-overflow: ellipsis; //超出部分以省略号显示
        white-space: nowrap;
      }
    }
    .recommend_case_right_detail {
      margin-top: 13px;
      display: flex;
      justify-content: space-between;

      .detail {
        .name {
          font-size: 14px;
          color: #333333;
        }
        .info {
          font-size: 12px;
          color: #333333;
        }
      }
      .tag {
        .tag_img {
          width: 50px;
          height: 40px;
        }
      }
    }
  }
}
</style>