<template>
  <div class="before_exercide_wrapper">
    <div class="left">
      <div class="left_top">
        <img
          class="left_top_img"
          :src="currentCaseDetail.patient_head_portrait_url"
          alt=""
        />
        <div class="left_top_info">
          <div class="left_top_info_title">
            <div class="title">{{ currentCaseDetail.symptom }}</div>
            <!-- <img class="tag" :src="putong" alt="" /> -->
          </div>
          <div class="left_top_info_detail">
            <div class="detail">
              <div class="name">
                {{ currentCaseDetail.patient_name }}｜{{ getPatientInfo }}
              </div>
              <!-- <div class="info"></div> -->
              <div class="degree">{{ getDegree }}</div>
            </div>
          </div>
          <div class="btn_wrapper">
            <Button
              type="primary"
              size="large"
              style="font-size: 16px; padding-left: 20px; padding-right: 20px"
              @click="doExercise()"
              >开始练习</Button
            >
          </div>
        </div>
      </div>
      <div class="left_bottom">
        <div class="outline">学习大纲</div>
        <div class="line"></div>
        <div class="outline_detail">
          {{ currentCaseDetail.study_purpose }}
        </div>
      </div>
    </div>
    <div class="right">
      <div class="right_title">病例推荐</div>
      <div class="right_recommend_wrapper">
        <recommend-case
          style="margin-top: 10px"
          v-for="item in recommendList"
          :key="'recommend' + item.id"
          :casedata="item"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { getData } from "../../../api/data";
import { postData } from "../../../api/postData";
import putong from "_static/Icon/putong.png";
import zhuanjia from "_static/Icon/zhuanjia.png";
import recommendCase from "./components/recommend-case.vue";
export default {
  name: "theoreticalExerciseBefore",
  data() {
    return {
      putong,
      zhuanjia,
      currentCaseDetail: {
        id: null,
        symptom: "",
        degree: 0,
        patient_name: "",
        patient_gender: "",
        patient_age: "",
        patient_head_portrait_url: "",
        patient_nation: "",
        study_purpose: "",
        cardinal_symptom: "",
        scence_desc: "",
        time_limit: 0,
        question_count: 0,
      },
      student_examine_id: 0,
      recommendList: [],
    };
  },
  components: {
    recommendCase,
  },
  mounted() {
    this.case_id = +this.$route.query.case_id;
    this.init();
  },
  methods: {
    init() {
      this.getTheoryDetail();
      this.getTheoryRecommendList();
    },
    // 获取病例详情
    getTheoryDetail() {
      let params = {
        case_id: this.case_id,
      };
      postData("v1/theory/getDetail", params).then((res) => {
        if (res.res_code === 1) {
          this.currentCaseDetail = res.data;
        }
      });
    },
    // 获取推荐病例
    getTheoryRecommendList() {
      let params = {
        case_id: this.case_id,
      };
      postData("v1/theory/getRecommendList", params).then((res) => {
        if (res.res_code === 1) {
          if (res.data && res.data.recommend_list) {
            this.recommendList = res.data.recommend_list;
          }
        }
      });
    },
    async doExercise() {
      await this.getStudentExamineId();
      if (!this.student_examine_id) return;
      this.$router.push({
        path: "theoretical-exercise-doing",
        query: {
          case_id: this.currentCaseDetail.id,
          student_examine_id: this.student_examine_id,
          time_limit: this.currentCaseDetail.time_limit,
        },
      });
    },
    // 获取测验id
    async getStudentExamineId() {
      let params = {
        examine_id: this.currentCaseDetail.id,
        type: 1,
      };
      await postData("v1/exercise/startTheory", params).then((res) => {
        if (res.res_code === 1) {
          this.student_examine_id = res.data.student_examine_id;
        } else {
          this.$Message.warning("获取练习失败");
        }
      });
    },
  },
  computed: {
    getPatientInfo() {
      let str = ``;
      if (
        this.currentCaseDetail.patient_gender &&
        this.currentCaseDetail.patient_gender == 1
      ) {
        str += "男";
      }
      if (
        this.currentCaseDetail.patient_gender &&
        this.currentCaseDetail.patient_gender == 2
      ) {
        str += "女";
      }
      this.currentCaseDetail.patient_nation
        ? (str += ` | ${this.currentCaseDetail.patient_nation}`)
        : "";
      this.currentCaseDetail.patient_age
        ? (str += ` | ${this.currentCaseDetail.patient_age}`)
        : "";
      return str;
    },
    getDegree() {
      let str = ``;
      let degree = this.currentCaseDetail.degree;
      switch (degree) {
        case 1:
          str = "难度：简单";
          break;
        case 2:
          str = "难度：适中";
          break;
        case 3:
          str = "难度：困难";
          break;
        default:
          str = "";
          break;
      }
      return str;
    },
  },
};
</script>

<style lang="less" scoped>
.before_exercide_wrapper {
  display: flex;
  justify-content: space-between;
  width: 100%;
  .left {
    flex: 1;
    background: #fff;
    padding: 30px;
    .left_top {
      display: flex;
      .left_top_img {
        height: 250px;
        width: 250px;
      }
      .left_top_info {
        display: flex;
        flex-direction: column;
        width: 100%;
        padding-left: 30px;
        padding-top: 10px;
        .left_top_info_title {
          display: flex;
          align-items: center;
          .title {
            font-size: 24px;
            color: #333333;
            font-weight: bold;
          }
          .tag {
            margin-left: 10px;
            width: 100px;
            height: 30px;
          }
        }
        .left_top_info_detail {
          display: flex;
          justify-content: space-between;
          width: 100%;
          .detail {
            .name {
              margin-top: 15px;
              font-size: 18px;
              font-weight: bold;
              color: #333333;
            }
            .info {
              margin-top: 15px;
              font-size: 16px;
              color: #333333;
            }
            .degree {
               margin-top: 15px;
              font-size: 16px;
              color: #333333;
            }
          }
        }
        .btn_wrapper {
          margin-top: auto;
          margin-bottom: 12px;
          justify-self: flex-end;
        }
      }
    }
    .left_bottom {
      padding-top: 30px;
      .outline {
        position: relative;
        padding-left: 10px;
        font-weight: bold;
        font-size: 18px;
        color: #4098ff;
      }
      .outline::before {
        content: "";
        width: 5px;
        height: 20px;
        background: #4098ff;
        position: absolute;
        left: 0px;
        top: 3px;
      }
      .line {
        margin-top: 14px;
        width: 100%;
        height: 1px;
        background: #ededed;
      }
      .outline_detail {
        padding-top: 15px;
        font-size: 16px;
        color: #333333;
        line-height: 25px;
      }
    }
  }
  .right {
    flex-shrink: 0;
    padding: 0 10px;
    width: 380px;

    background: #eee;

    .right_title {
      position: relative;
      padding: 15px 0;
      font-size: 18px;
      color: #333333;
      font-weight: bold;
      text-align: center;
    }
    .right_title::before {
      content: "";
      width: 120px;
      height: 1px;
      background: #cdced3;
      position: absolute;
      left: 0px;
      top: 50%;
    }
    .right_title::after {
      content: "";
      width: 120px;
      height: 1px;
      background: #cdced3;
      position: absolute;
      right: 0px;
      top: 50%;
    }
    .right_recommend_wrapper {
      overflow-y: auto;
      overflow-x: hidden;
      height: calc(100vh - 140px);
    }
  }
}
</style>