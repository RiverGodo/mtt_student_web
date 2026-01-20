<template>
  <div class="case-head">
    <!-- <ScoringModal v-if="type==1&&state==2" :fraction="fraction" :showModal="showModal" @close="close" @confirm="confirm"  /> -->
    <div v-if="back" class="back" @click="goBack">返回上一页</div>
    <div class="case-head-pers" @click="seePatientInfo">
      <img
        v-if="!destroy"
        ref="head_img"
        class="case-head-img"
        :src="headImg"
        alt="头像失效"
        @error="imgerror"
      />
      <img
        v-else
        class="case-head-img"
        src="http://sfile.9mededu.com/user_task/20200113170143.jpg"
        alt
      />
      <!-- <div v-if="isTrainees" class="personal-data">个人资料</div> -->
    </div>
    <div class="head-details" v-if="isShowBtn">
      <p class="head-details-title">
        <span class="white-regular2 head-details-t1">{{patientData.patient_division}}</span>
        <span class="white-regular1">{{patientData.symptom}}</span>
      </p>
      <p class="white-regular3 head-details-per">
        <span>{{patientData.patient_name}}</span>
        <span
          class="head-details-per2"
        >{{$config.setSex(patientData.patient_gender)}} | {{patientData.patient_age}} | {{patientData.patient_nation}}</span>
      </p>
    </div>
    <div class="head-details" v-if="isPersonal">
      <p
        v-if="type"
        class="head-details-title white-medium2"
      >{{patientData.realname}}的{{title}}{{typeTit}}</p>
      <div v-else class="head-details-title2 white-medium2">
        {{patientData.realname}}
        <img v-if="handleSex" :src="handleSex" />
        <!-- <span v-else >未知</span> -->
      </div>
      <p class="head-details-per" v-if="isShowTitle">
        <span class="white-regular4">{{title2}}：{{patientData.title}}</span>
        <span style="margin-left: 50px" class="white-regular4">{{title}}用时：{{patientData.use_time}}</span>
      </p>
      <div style="display: flex; text-align: left" v-if="!type">
        <div>
          <p class="head-details-type">用户ID：{{patientData.user_id}}</p>
          <p class="head-details-type">年级/班级：{{patientData.grade_name}}</p>
          <p class="head-details-type">科室：{{patientData.dept_name}}</p>
        </div>
        <div style="margin-left: 40px">
          <p class="head-details-type">类型：{{patientData.student_type}}</p>
          <p class="head-details-type">证件号：{{patientData.id_num}}</p>
          <p class="head-details-type">注册时间：{{patientData.create_time}}</p>
        </div>
      </div>
      <!-- <p class="head-details-per details-item" v-if="!type">
                <span class="head-details-type">证件类型：</span><span class="white-regular4">{{$config.getIdType(patientData.id_type)}}</span>
      </p>-->
    </div>
    <div class="head-right" v-if="isTrainees">
      <p class="white-regular5" v-if="isTime">数据统计截止日期：{{newDates}}</p>
      <div class="rigth-item">
        <div>
          <p class="white-medium1 case-count">
            {{patientData.case_count}}
            <span class="white-medium3">个</span>
          </p>
          <p class="white-regular3">学习病例</p>
        </div>
        <div class="rigth-item-num case-count">
          <p class="white-medium1">
            {{patientData.count}}
            <span class="white-medium3">次</span>
          </p>
          <p class="white-regular3">完成病例</p>
        </div>
      </div>
    </div>
    <div v-if="isReports" class="reports-right">
      <div class="item" v-for="(t,i) in rightList" :key="i" v-if="t.title!='得分项'">
        <p>
          <span class="white-medium5">{{t.num1}}</span>
          <span class="white-regular6">{{t.num2}}</span>
        </p>
        <p class="white-regular3 title">
          {{t.title}}
          <Tooltip v-if="type == 2 || type == 3" :content="setContent(i)" theme="light">
            <Icon color="#fff" :size="18" type="ios-help-circle-outline" />
          </Tooltip>
        </p>
      </div>
    </div>
    <Button class="btn" v-if="isShowBtn" @click="seePatientInfo" type="primary">查看患者信息</Button>
  </div>
</template>
<script>
// import ScoringModal from './scoring-modal.vue'
import ScoreCescription from "./score-cescription.vue";
import { postData } from "@/api/postData";
import types from "@/types";
import female from "../assets/sex/female.png";
import male from "../assets/sex/male.png";
const NUM = { type: Number, default: 0 };
export default {
  components: { ScoreCescription },
  data() {
    let typeTitle =
      this.type == 1
        ? "练习病例"
        : this.type == 2
        ? "综合费用"
        : this.type == 3
        ? "综合费用"
        : "学习";
    let practiceList = [
      { num1: "0个", num2: "/0个", title: "得分项" },
      { num1: "¥0", num2: "/¥0", title: "辅检费用" },
    ];
    let d =
      this.state == 1 && this.type == 1
        ? practiceList
        : [{ num1: "¥0", num2: "/¥0", title: typeTitle }];
    return {
      rightList: [
        {
          num1: "0分",
          num2: "/100分",
          title: this.type == 1 ? "个人得分" : "综合得分",
        },
        ...d,
      ],
      fraction: 0,
      showModal: false,
      showCescriptionModal: false,
      destroy: false,
    };
  },
  props: {
    studentCost: NUM,
    rightCost: NUM,
    rightCount: NUM,
    answerCount: NUM,
    examState: NUM,
    doStates: {},
    patientData: types.PropsObject(),
    type: NUM,
    state: NUM,
    isTime: types.PropsBoolean(),
    scoreState: {},
    back: types.PropsObject(),
  },
  watch: {
    a: {
      handler: function (newVal, oldVal) {
        let c = Math.round((this.rightCount / this.answerCount) * 100);
        this.fraction = Number.isNaN(c) || c < 0 ? 0 : c;
        if (this.type == 1 && this.state == 1) {
          if (this.scoreState){
            let score = this.$route.query.score
            if(score){
              this.rightList[0].num1 = score > 0 ? score : 0 + "分";
            }
          }
            
          this.rightList[1].num1 = this.rightCount + "个";
          this.rightList[1].num2 = "/" + this.answerCount + "个";
          this.rightList[2].num1 = "¥" + this.studentCost;
          this.rightList[2].num2 = "/¥" + this.rightCost;
        }
      }
    },
    patientData(_new) {
      if (this.type == 2 || this.type == 3) {
        if (this.state == 1) {
          if (this.scoreState)
            this.rightList[0].num1 = this.patientData.score || 0 + "分";
          this.rightList[1].num1 = "¥" + this.patientData.standard_treat_cost;
          this.rightList[1].num2 = "/¥" + this.patientData.student_treat_cost;
        }
      }
    },
  },
  created() {
    this.numInits();
    this.destroy = false;
  },
  computed: {
    // 同时监听 
    a(){
        let c = Math.round((this.rightCount / this.answerCount) * 100);
        this.fraction = Number.isNaN(c) || c < 0 ? 0 : c;
        if (this.type == 1 && this.state == 1) {
          if (this.scoreState){
            let score = this.$route.query.score
            if(score){
              this.rightList[0].num1 = score > 0 ? score : 0 + "分";
            }
          }
          this.rightList[1].num1 = this.rightCount + "个";
          this.rightList[1].num2 = "/" + this.answerCount + "个";
          this.rightList[2].num1 = "¥" + this.studentCost;
          this.rightList[2].num2 = "/¥" + this.rightCost;
        }
    },
    handleSex() {
      return this.patientData.sex == 1
        ? male
        : this.patientData.sex === 0
        ? female
        : "";
    },
    isShowTitle() {
      if (this.doStates)
        return this.type == 1
          ? true
          : (this.type == 2 || this.type == 3) && this.examState == 2
          ? true
          : false;
      return false;
    },
    newDates() {
      return this.$config.formatTime(new Date());
    },
    headImg() {
      return this.patientData.hasOwnProperty("img_url")
        ? this.patientData.img_url
        : this.patientData.patient_head_portrait_url;
    },
    isShowBtn() {
      return this.$route.name == "view-cases";
    },
    isPersonal() {
      let d = ["personal-center", "view-reports"];
      return d.includes(this.$route.name);
    },
    isTrainees() {
      return this.$route.name == "personal-center";
    },
    isReports() {
      return this.$route.name == "view-reports" && this.state == 1;
    },
    typeTit() {
      return this.type == 1 ? "成绩报告" : this.type == 2 ? "成绩报告" : "";
    },
    title() {
      return this.type == 1
        ? "练习"
        : this.type == 2
        ? "考试"
        : this.type == 3
        ? "作业"
        : "学习";
    },
    title2() {
      return this.type == 1
        ? "病例名称"
        : this.type == 2
        ? "考试标题"
        : this.type == 3
        ? "作业标题"
        : "学习";
    },
    scoreUrl() {
      return this.type == 1
        ? "exercise/giveMark"
        : this.type == 2
        ? "考试"
        : this.type == 3
        ? "作业"
        : "";
    },
  },
  methods: {
    setContent(i) {
      return i ? "所有病例辅检费用的平均费用" : "所有病例的平均得分";
    },
    numInits() {
      if (!this.scoreState) {
        this.rightList[0].num1 = "未评分";
        this.rightList[0].num2 = "/100分";
      }
    },
    description() {
      this.showCescriptionModal = true;
    },
    closeCescriptionModal() {
      this.showCescriptionModal = false;
    },
    seePatientInfo() {
      this.$emit("seePatientInfo");
    },
    goBack() {
      this.$router.replace(this.back);
    },
    confirmFraction() {
      this.showModal = true;
    },
    setQuerydata(d) {
      let str = "";
      let len = Object.keys(d).length;
      for (let i in d) {
        str += i + "=" + d[i] + "&";
      }
      return str;
    },
    confirm() {
      this.close();
      postData(this.scoreUrl, {
        id: +this.$route.query.id,
        score: this.fraction,
      }).then((res) => {
        if (res.res_code == 1) {
          this.$Message.success("评分成功！");
          let d = this.$route.query;
          d.state = "1";
          d.score = this.fraction;
          let str = this.setQuerydata(d);
          let str2 = str.slice(0, str.length - 1);
          window.location.href = "dashboard/" + this.$route.name + "?" + str2;
        }
      });
    },
    close() {
      this.showModal = false;
    },
    imgerror() {
      this.destroy = true;
    },
  },
};
</script>
<style lang="less" scoped>
.head-details-type {
  color: #fff;
  font-family: PingFangSC-Regular;
  font-size: 0.28rem;
  margin-top: 0.04rem;
}
.score-description {
  display: flex;
  align-items: center;
  .score-description-img {
    width: 0.32rem;
    height: 0.32rem;
    margin-right: 0.2rem;
  }
}
.case-head {
  width: 100%;
  height: 3.4rem;
  background: url("../assets/case/bg.png");
  background-repeat: no-repeat;
  background-size: 100% 100%;
  padding: 0.9rem 2rem 0 2rem;
  display: inline-flex;
  position: relative;
  .back {
    width: 2.2rem;
    height: 0.76rem;
    position: absolute;
    text-align: center;
    font-family: PingFangSC-Regular;
    font-size: 0.32rem;
    color: #ffffff;
    cursor: pointer;
    top: 0.4rem;
    left: 0;
    background: #4098ff;
    border-radius: 0 1.64rem 1.64rem 0;
    line-height: 0.76rem;
    color: #fff;
  }
  &-pers {
    width: 3rem;
    height: 3rem;
    // border-radius: 1.53rem;
    // border: 0.08rem solid #FFFFFF;
    // box-shadow: 0 0.04rem 0.2rem 0 rgba(14,21,59,0.25);
    z-index: 1;
    // cursor: pointer;
    position: relative;
    top: -0.7rem;
    &:hover {
      .personal-data {
        display: block;
      }
    }
    .case-head-img {
      width: 3rem;
      height: 3rem;
      border-radius: 1.5rem;
    }
    .personal-data {
      position: absolute;
      display: none;
      text-align: center;
      top: 3.32rem;
      left: 2.3rem;
      width: 2.5rem;
      height: 0.66rem;
      line-height: 0.6rem;
      background: url("../assets/case/head-pers.png");
      background-repeat: no-repeat;
      background-size: 100% 100%;
      color: #fff;
    }
  }
  .head-details {
    margin-left: 0.8rem;
    .head-details-title {
      margin-bottom: 0.34rem;
      text-align: left;
    }
    .head-details-title {
      margin-bottom: 0.2rem;
      text-align: left;
    }
    .head-details-t1 {
      padding: 0.04rem 0.2rem;
      background: #35407c;
      border-radius: 0.04rem;
      border-radius: 0.04rem;
      margin-right: 0.4rem;
    }
    .head-details-per {
      text-align: left;
      .head-details-per2 {
        margin-left: 0.4rem;
      }
    }
    .details-item {
      margin-top: 0.16rem;
    }
  }
  .btn {
    width: 2.8rem;
    height: 0.8rem;
    background: #4098ff;
    border-radius: 0.08rem;
    border-radius: 0.08rem;
    position: absolute;
    right: 2.4rem;
    top: 1.3rem;
  }
  .head-right {
    position: absolute;
    right: 1rem;
    top: 0.4rem;
    padding-bottom: 0.58rem;
    .rigth-item {
      display: flex;
      margin-top: 0.58rem;
      .case-count {
        text-align: center;
      }
      .rigth-item-num {
        margin-left: 1.6rem;
      }
    }
  }
  .reports-right {
    position: absolute;
    right: 0.8rem;
    top: 1.28rem;
    padding-bottom: 0.86rem;
    display: flex;
    .item {
      margin-right: 1.2rem;
      .title {
        margin-top: 0.26rem;
        text-align: center;
      }
    }
  }
  .practice-scoring {
    position: absolute;
    right: 2rem;
    top: 0.82rem;
    display: flex;
    flex-direction: column;
    p {
      .item2 {
        margin-left: 0.4rem;
      }
    }
    .practice-fraction {
      display: inline-flex;
      height: 0.8rem;
      align-items: center;
      margin-top: 0.52rem;
      .fraction {
        width: 2.8rem !important;
        margin-left: 0.3rem;
      }
      .fraction-btn {
        width: 2.24rem;
        height: 0.8rem;
        background: #4098ff;
        border-radius: 0.08rem;
        border-radius: 0.08rem;
        margin-left: 0.2rem;
      }
    }
  }
}
/deep/ .ivu-input-number-input {
  text-align: center;
}
</style>


