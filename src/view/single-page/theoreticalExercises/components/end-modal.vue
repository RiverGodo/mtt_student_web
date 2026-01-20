<template>
  <div class="end_modal">
    <Modal v-model="show" width="920px" :closable="false" :footer-hide="true" :mask-closable="false">
      <div class="title">练习结束</div>
      <div class="modal_wrapper">
        <img class="end_img" :src="exerciseEnd" alt="" />
        <div class="modal_right">
          <div class="info_line">成绩： <span class="span_blue">{{result.score}}</span> 分<span class="span_gray">/ 满分 {{result.total_score}}分</span></div>
          <div class="info_line">答案：答对 <span class="span_green">{{result.right_count}}</span>  题，答错 <span class="span_red">{{result.wrong_count}}</span> 题 <span class="span_gray">/ 共{{result.question_count}}题</span></div>
          <div class="info_line">用时：<span :class="[result.accumulated_time - limitTime * 60 >=0 ? 'span_red':'span_blue']">{{result.accumulated_time|formateTime}}</span> <span class="span_gray"> / 限时{{limitTime}}分钟</span></div>
          <div class="review">
            <div class="review_title">试题点评：</div>
            {{result.theory_comment}}
          </div>
          <div class="btn_group">
            <Button type="primary" ghost style="padding:5px 20px;font-size: 16px;" @click="backToList">返回列表</Button>
            <Button type="primary" style="padding:5px 20px;font-size: 16px;margin-left:10px" @click="exerciseAgain">再练一次</Button>
          </div>
        </div>
      </div>
    </Modal>
  </div>
</template>

<script>
import exerciseEnd from "_static/Icon/exercise_end.png";
export default {
  name: "endModal",
  props:{
    result:{
      type:Object,
      default:()=>{
        return {}
      }
    }
  },
  data() {
    return {
      show: false,
      exerciseEnd,
      limitTime:+this.$route.query.time_limit
    };
  },
  methods: {
    ok() {},
    cancel() {},
    backToList(){
      this.$router.push({
        name:'theoreticalExercises'
      })
    },
    exerciseAgain(){
      this.$router.push({
        path:'theoretical-exercise-before',
        query:{
          case_id:+this.$route.query.case_id
        }
      })
    }
  },
  filters:{
    formateTime(result) {
      let m =
        Math.floor((result / 60) % 60) < 10
          ? "0" + Math.floor((result / 60) % 60)
          : Math.floor((result / 60) % 60);
      let s =
        Math.floor(result % 60) < 10
          ? "0" + Math.floor(result % 60)
          : Math.floor(result % 60);
      return m + ":" + s
    },
  }
};
</script>

<style lang="less" scoped>
.title {
  width: 100%;
  text-align: center;
  font-size: 32px;
  color: #333333;
  font-weight: bold;
}
.modal_wrapper {
  display: flex;
  .end_img {
    width: 360px;
    height: 310px;
  }
  .modal_right {
    font-size: 16px;
    .info_line {
      margin-top: 15px;
      .span_blue{
        color: #4098FF;
      }
      .span_gray{
        color: #9397AD;
      }
      .span_green{
        color: #52C41A ;
      }
      .span_red{
        color: #F45A07;
      }
    }
    .review {
      margin-top: 20px;
      padding: 15px;
      width: 510px;
      max-height: 193px;
      overflow-y: auto;
      background: #f4f9ff;
      border-radius: 10px;
      font-size: 14px;
      color: #004ca6;
      .review_title {
        font-size: 16px;
        color: #004ca6;
      }
    }
    .btn_group{
      margin-top: 20px;
    }
  }
}
</style>