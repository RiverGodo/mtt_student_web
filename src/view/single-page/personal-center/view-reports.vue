<template>
  <div class="case">
    <CaseHead
      :back="back"
      :state="+$route.query.state"
      :scoreState="+$route.query.score_state"
      :doStates="doStates"
      :examState="+this.$route.query.exam_state"
      :type="+$route.query.type"
      :studentCost="studentCost"
      :rightCost="rightCost"
      :answerCount="answerCount"
      :rightCount="rightCount"
      :patient-data="patientData"
    />
    <div class="case-main-personal">
      <div v-if="type==2||type==3" class="exam-info">
        <!-- <div class="title grey-medium2">{{exTitle}}信息</div> -->
        <div class="de">
          <!-- <p class="grey-medium4 de-title">{{examData.exam_name}}</p> -->
          <span>选择病例：</span>
          <Select class="case-select" v-model="caseIdActive" @on-change="caseChange">
            <Option
              v-for="(item, k) in caseList"
              :value="item.id"
              :key="k"
            >病例{{ k + 1 }}：{{ item.symptom }}</Option>
          </Select>
          <span style="margin-left: 50px">得分：{{scores}}分</span>
          <span style="margin-left: 50px">辅检费用：¥{{studentCost}} / ¥ {{rightCost}}</span>
          <span style="margin-left: 50px">用时：{{caseInfo.use_time}}</span>
          <!-- <p class="de-item">
                       <img src="../../../assets/case/mechanism.png" /> <span>{{examData.organization_name}}</span>
                       <img src="../../../assets/case/assessment.png" /> <span>{{examData.type == 1 ? '完成所有病例' : examData.type == 2 ? '随机完成1个病例' : '自主选择病例'}}</span>
                       <span v-if="type==2"><img  src="../../../assets/case/duration.png" /> <span>限{{examData.duration}}分钟</span></span>
                       <span style="display: block; margin-top: 20px;" v-else-if="type==3">作业起止时间：{{examData.start_time}} ~ {{examData.end_time}}</span>
          </p>-->
        </div>
      </div>
      <div :class="(type==2||type==3) ? 'case-right2' : 'case-right'">
        <div class="item" v-for="(t,i) in rigthList" :key="i">
          <img v-if="t.img" :src="t.img" />
          <span v-if="t.bg" :style="{marginRight:'10px',width:'16px',height:'16px',borderRadius:'100%',background:t.bg}"></span>
          <span>{{t.title}}</span>
        </div>
      </div>
      <Tabs v-model="activePane" @on-click="tabs">
        <TabPane label="诊疗日志" name="name1"></TabPane>
        <TabPane label="参考答案" name="name2"></TabPane>
        <TabPane label="提纲查看" name="name3"></TabPane>
          <!-- <caseOutline_1 ref="outline"/> -->
        
      </Tabs>
      <div class="diary-treat" v-show="panes && activePane =='name1' ">
        <!-- <div  v-if="type==2||type==3" >
                            <div v-if="doStates">
                                <div class="exam-scoring grey-regular5" v-if="examState">
                                    <span>得分项：<span class="exam-medium">{{rightCount}}个</span>/{{answerCount}}个</span>
                                    <span>辅检费用：<span class="exam-medium">¥{{studentCost}}</span>/¥{{rightCost}}</span>
                                    <span class="exam-fraction" v-if="!isScore">得分：{{scores}}分</span>
                                </div>
                            </div>
                            <div class="exam-scoring  grey-regular5" v-else>未做该病例</div>
        </div>-->
        <DiaryTreat
          :student_answer="student_answer"
          :treatsData="treatsData"
          :treats="treatsJournal"
          :caseInfo="caseInfo"
          :mockDiagnosesList="mockDiagnosesList"
          :objectivetests="objectivetestsJournal"
          :mockDiagnosesEnd="mockDiagnosesJournal"
        />
      </div>
      <div class="time-line-records" v-show="!panes && activePane =='name2'">
        <TimeLineRecord
          :refer_answer="refer_answer"
          :summary_info="summary_info"
          :treats="treats"
          :objectivetests="objectivetests"
          :mockDiagnosesEnd="mockDiagnoses"
          :mockDiagnosesInit="mockDiagnosesInit"
        />
      </div>
      <div v-show="activePane =='name3'">
        <caseOutline ref="outline" :outlinesee="true" :dragcanvas="true" />
      </div>
    </div>
  </div>
</template>
<script>
import { postData } from "@/api/postData";
import timelineRecordMixins from "../../mixins/timelineRecordMixins";
import correct from "assets/case/correct.png";
import error from "assets/case/error.png";
import neutral from "assets/case/neutral.png";
import noChoice from "assets/case/no-choice.png";
import DiaryTreat from "_c/diary-treat.vue";
import { async } from "q";
import caseOutline from "_c/case-outline";
// import caseOutline_1 from '_c/case-outline/outline'

export default {
  components: { DiaryTreat, caseOutline },
  mixins: [timelineRecordMixins],
  data() {
    return {
      treatsJournal: null,
      activePane: "name1",
      caseIdActive: null,
      showModal: false,
      panes: true,
      back: {},
      caseInfo: {},
      objectivetestsJournal: [],
      mockDiagnosesJournal: [],
      patientData: {},
      journal: [
        { img: correct, title: "得分项" },
        { img: error, title: "扣分项" },
        { img: neutral, title: "未得分项" },
      ],
      answer: [
        { img: correct, title: "已选择" },
        { img: noChoice, title: "未选择" },
      ],
      graphlegend: [
        { bg: '#ACED8D', title: "全部选对" },
        { bg: '#FFD278', title: "部分选对" },
        { bg: '#FF9191', title: "全部未选" },
      ],
      rigthList: [],
      studentCost: 0,
      rightCost: 0,
      answerCount: 0,
      wrongCount: 0,
      rightCount: 0,
      examData: {},
      caseState: false,
      caseList: [],
      refer_answer: [],
      summary_info:"", // 病例总结
      student_answer: [],
    };
  },
  computed: {
    examState() {
      return this.$route.query.exam_state == 2;
    },
    ids() {
      return this.type == 2
        ? { room_id: +this.$route.query.room_id }
        : this.type == 3
        ? { homework_id: +this.$route.query.homework_id }
        : {};
    },
    doStates() {
      return +this.$route.query.do_state
        ? +this.$route.query.do_state
        : this.caseState
        ? true
        : false;
    },
    exTitle() {
      return this.type == 2 ? "考试" : this.type == 3 ? "作业" : "";
    },
    scores() {
      return this.caseInfo.score_state ? this.caseInfo.score : "未评";
    },
    isScore() {
      return this.caseInfo.score_state ? false : true;
    },
    type() {
      return this.$route.query.type;
    },
    state() {
      return this.$route.query.state;
    },
    //学员信息接口
    headUrl() {
      return this.type == 1
        ? "exercise/getUserInfo"
        : this.type == 2
        ? "exam/getExamInfo"
        : this.type == 3
        ? "homework/getHWInfo"
        : "";
    },
    //病例信息接口
    caseUrl() {
      return this.type == 1
        ? "exercise/getCaseInfo"
        : this.type == 2
        ? "exam/getCaseInfo"
        : this.type == 3
        ? "homework/getCaseInfo"
        : "";
    },
    //诊疗日志 诊断
    diagnosisUrl() {
      return this.type == 1
        ? "exercise/getMockDiagnosis"
        : this.type == 2
        ? "exam/getMockDiagnosis"
        : this.type == 3
        ? "homework/getMockDiagnosis"
        : "";
    },
    //诊疗日志 处置治疗
    treatsUrl() {
      return this.type == 1
        ? "exercise/getTreat"
        : this.type == 2
        ? "exam/getTreat"
        : this.type == 3
        ? "homework/getTreat"
        : "";
    },
    //诊疗日志 模拟考试
    objectivetestsUrl() {
      return this.type == 1
        ? "exercise/getObjectivetests"
        : this.type == 2
        ? "exam/getObjectivetests"
        : this.type == 3
        ? "homework/getObjectivetests"
        : "";
    },
    scoreUrl() {
      return this.type == 2
        ? "exam/giveMark"
        : this.type == 3
        ? "homework/giveMark"
        : "";
    },
  },
  created() {
    this.rigthList = this.journal;
    let url = this.$route.query.back;
    this.back = { name: url };
    if (this.$route.query.type == 1) {
      this.practiceInit();
    }
    if (this.$route.query.type == 2 || this.$route.query.type == 3) {
      this.examInit();
    }
  },
  mounted() {
    this.getUnscramble();
  },
  methods: {
    getUnscramble() {
      if (
        +this.$route.query.case_id ||
        localStorage.getItem("InterrogationName")
      ) {
        let d = {
          case_id:
            +this.$route.query.case_id ||
            JSON.parse(localStorage.getItem("InterrogationName")).id,
          case_diagnosis_id: +this.$route.query.id,
        };
        postData("case/getUnscramble", d).then((res) => {
          if (res.res_code == 1) {
            this.refer_answer = res.data.refer_answer;
            this.summary_info = res.data.summary_info
            this.student_answer = res.data.student_answer;
          }
        });
      }
    },
    closeModal() {
      this.showModal = false;
    },
    examInit() {
      let d = { ...this.ids, user_id: +this.$route.query.id };
      this.getExamHeadData(this.headUrl, d);
    },
    handLeClearCount() {
      this.answerCount = 0;
      this.wrongCount = 0;
      this.rightCount = 0;
      this.studentCost = 0;
      this.rightCost = 0;
    },
    // 处理考试
    getExamData() {
      let d = { ...this.ids, user_id: +this.$route.query.id };
      let d2 = { ...d, case_id: this.caseIdActive };
      this.handLeClearCount();
      new Promise((resolve, reject) => {
        this.getCaseInfo(this.caseUrl, { ...d, id: this.caseIdActive });
        resolve();
      })
        // 诊疗日志
        .then(() => {
          this.getDiagnosisJournal(this.diagnosisUrl, d2);
          return true;
        })
        .then(() => {
          this.getTreatsJournal(this.treatsUrl, d2);
          return true;
        })
        .then(() => {
          this.getObjectivetestsJournal(this.objectivetestsUrl, d2);
          return true;
        })
        // 参考答案
        .then(() => {
          this.getMockDiagnoses(this.caseIdActive);
          return true;
        })
        .then(() => {
          this.getTreats(this.caseIdActive);
          return true;
        })
        .then(() => {
          this.getObjectivetests(this.caseIdActive);
        });
    },
    practiceInit() {
      new Promise((resolve, reject) => {
        this.getHeadData(this.headUrl);
        resolve();
      })
        .then(() => {
          this.getCaseInfo(this.caseUrl);
          this.handLeClearCount();
          return true;
        })
        //诊疗日志
        .then(() => {
          this.getDiagnosisJournal(this.diagnosisUrl);
          return true;
        })
        .then(() => {
          this.getTreatsJournal(this.treatsUrl);
          return true;
        })
        .then(() => {
          this.getObjectivetestsJournal(this.objectivetestsUrl);
          return true;
        })
        // 参考答案
        .then(() => {
          this.getMockDiagnoses();
          return true;
        })
        .then(() => {
          this.getTreats();
          return true;
        })
        .then(() => {
          this.getObjectivetests();
        });
    },
    caseChange(id) {
      this.caseList.forEach((t) => {
        if (t.id === id) this.caseState = t.do_state;
      });
      this.getExamData();
    },
    getExamHeadData(url, d) {
      let loadingInstance = this.$LoadingY({
        message: "加载中，请稍后",
        show: true,
      });
      postData(url, d).then((res) => {
        if (res.res_code == 1) {
          this.examData = res.data;
          this.patientData = this.$config.setDataK(res.data.userInfo);
          if (res.data.cases && res.data.cases.length > 0) {
            this.caseList = res.data.cases;
            this.caseIdActive = this.caseList[0].id;
            this.caseState = this.caseList[0].do_state;
            this.getExamData();
          }
          this.patientData.use_time = res.data.use_time;
          this.patientData.score = res.data.score;
          this.patientData.complate_case_count = res.data.complate_case_count;
          this.patientData.case_count = res.data.case_count;
          this.patientData.title = res.data.exam_name || res.data.homework_name;
          this.patientData.student_treat_cost =
            res.data.student_treat_cost || 0;
          this.patientData.standard_treat_cost =
            res.data.standard_treat_cost || 0;
          if (loadingInstance) loadingInstance.close();
        }
      });
    },
    getHeadData(url) {
      let loadingInstance = this.$LoadingY({
        message: "加载中，请稍后",
        show: true,
      });
      postData(url, { id: +this.$route.query.id }).then((res) => {
        if (res.res_code == 1) {
          this.patientData = res.data[0];
          if (loadingInstance) loadingInstance.close();
        }
      });
    },
    /**
     * data 节点标记数据
     * graph 原始提纲数据
     * 此处 设置 组合节点 每个 child_shape 的 element_or_illness_id element_type
     * 每个 child_shape 的 tag 的 element_or_illness_id element_type
     */
    setData(data, graph) {
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          let element = data[key];
          let filter = [];
          if (Array.isArray(element)) {
            element.forEach((child, child_idx) => {
              // 处理 illness
              if (child.illness_name && child.type) {
                filter.push(child);
              }
              // 处理 elements
              if (child.element_name && child.shwo_state) {
                filter.push(child);
              }
            });
            data[key] = filter;
          }
        }
      }
      graph.nodes.map((item) => {
        for (let i in data) {
          if (item.id == i) {
            console.log(i);
            if (item.children && item.children.length > 0) {
              item.children.forEach((child) => {
                child.right_state = -1;
                data[i].forEach((d) => {
                  if (child.child_shape_id == d.child_shape_id) {
                    child.element_type = d.type;
                    child.element_or_illness_id = d.id;
                    child.right_state = +d.right_state;
                    child.tags.push({
                      type: d.type,
                      label: d.element_name || d.illness_name,
                      files: [],
                      id: d.id,
                    });
                  }
                });
              });
            } else {
              data[i].forEach((d) => {
                if (d.parent_node_id === item.id) {
                  item.tags.push({
                    type: d.type,
                    label: item.label,
                    files: [],
                    id: d.id,
                  });
                }
              });
            }
          }
        }
      });

      this.$refs.outline.data = graph;
      this.$refs.outline.graph.read(graph);
      this.$refs.outline.updateCanvasSize();
    },
    getCaseInfo(url, d) {
      // 获取节点相关信息
      let p1 = PostData("/v1/case/getElementShowState", {
        case_id: +this.$route.query.case_id || this.caseIdActive,
        case_diagnosis_id: +this.$route.query.id,
      });
      let p2 = PostData("/v1/case/getIllnessShowState", {
        case_id: +this.$route.query.case_id || this.caseIdActive,
        case_diagnosis_id: +this.$route.query.id,
      });

      Promise.all([p1, p2])
        .then((res) => {
          let p1_result = res[0].data;
          let p2_result = res[1].data;
          return Object.assign({}, p1_result, p2_result);
        })
        .then((res) => {
          let node_info_list = res;
          postData(url, d || { id: +this.$route.query.id }).then((res) => {
            if (res.res_code == 1) {
              this.caseInfo = res.data;
              if (res.data.case_outline) {
                let oulin_data = JSON.parse(res.data.case_outline.outline);
                this.setData(node_info_list, oulin_data);
              }
            }
          });
        });
    },
    tabs(name) {
      if (name == "name3") {
        this.$refs.outline.updateCanvasSize();
      }
      this.panes = name == "name1";
      let type = {
        name1: this.journal,
        name2: this.answer,
        name3: this.graphlegend,
      };
      this.rigthList = type[name];

      // this.panes = !this.pane
      // this.rigthList = name === 'name1' ? this.journal : this.answer
    },
    handLePostData(url, filed, d) {
      postData(url, d || { id: +this.$route.query.id }).then((res) => {
        if (res.res_code == 1 && res.data) {
          if (res.data.hasOwnProperty("data")) {
            let d = res.data;
            this[filed] = res.data.data;
            this.$nextTick(() => {
              if (d.answer_count) this.answerCount += d.answer_count;
              if (d.wrong_count) this.wrongCount += d.wrong_count;
              if (d.right_count) this.rightCount += d.right_count;
              if (d.student_cost) this.studentCost = d.student_cost;
              if (d.right_cost) this.rightCost = d.right_cost;
            });
          } else this[filed] = null;
        }
      });
    },
    getDiagnosisJournal(url, d) {
      this.handLePostData(url, "mockDiagnosesJournal", d);
    },
    getTreatsJournal(url, d) {
      this.handLePostData(url, "treatsJournal", d);
    },
    getObjectivetestsJournal(url, d) {
      this.handLePostData(url, "objectivetestsJournal", d);
    },
  },
};
</script>
<style lang="less" scoped>
.exam-scoring {
  position: relative;
  display: inline-flex;
  width: 100%;
  height: 0.8rem;
  padding-left: 4.72rem;
  margin-bottom: 0.2rem;
  .exam-medium {
    font-family: PingFangSC-Medium;
    font-size: 0.4rem;
    color: #000000;
    letter-spacing: 0.0234rem;
  }
  .item2 {
    margin-left: 1rem;
  }
  .exam-fraction {
    position: absolute;
    right: 2rem;
    display: inline-flex;
    height: 0.8rem;
    align-items: center;
  }
}
.time-line-records {
  height: auto;
}
.diary-treat {
  height: auto;
}
.case {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #fff;
  .case-main-personal {
    width: 100%;
    height: calc(100% - 3.4rem);
    position: relative;
    top: -0.66rem;
  }
}
.exam-info {
  height: 1.4rem;
  display: flex;
  flex-direction: row;
  align-items: center;
  // background: #FAFAFD;
  // border-radius: 0.08rem;
  margin-top: 0.1rem;
  margin-left: 4.72rem;
  .title {
    padding: 0.3rem 0.4rem;
    letter-spacing: 0.0234rem;
    border-bottom: 0.02rem solid #dfe0e6;
    text-align: left;
  }
  .de {
    width: 100%;
    // padding: 0.48rem 0.8rem 0rem 0.72rem;
    position: relative;
    text-align: left;
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-direction: row;
    font-size: 0.28rem;
    .de-title {
      margin-bottom: 0.32rem;
      letter-spacing: 0.028rem;
    }
    .de-item {
      img {
        width: 0.36rem;
        height: 0.34rem;
        position: relative;
        top: 0.04rem;
        margin-right: 0.16rem;
      }
      span {
        font-family: PingFangSC-Medium;
        font-size: 0.36rem;
        color: #6d7183;
        letter-spacing: 0.021rem;
        margin-right: 0.6rem;
      }
    }
    .case-select {
      // position: absolute;
      // right: 0.8rem;
      // top: 0.48rem;
      font-family: PingFangSC-Regular;
      font-size: 0.32rem;
      color: #333333;
      width: 5.9rem;
      height: 0.84rem;
      /deep/ .ivu-select-selection {
        width: 5.9rem;
        height: 0.8rem;
        border: 0.02rem solid #4098ff;
        border-radius: 0.08rem;
        /deep/ .ivu-select-selected-value {
          height: 0.8rem;
          line-height: 0.8rem;
          padding-left: 0.3rem;
        }
      }
    }
  }
}
/deep/.ivu-tabs-nav-scroll {
  display: flex;
  justify-content: flex-start;
}
/deep/.ivu-tabs-nav {
  display: flex;
}
/deep/.ivu-tabs-tab {
  width: 2.44rem !important;
  height: 1.2rem !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  font-family: PingFangSC-Regular;
  font-size: 0.36rem;
  color: #474c63;
  letter-spacing: 0;
  padding: 0 0.5rem !important;
}
/deep/.ivu-tabs-ink-bar {
  background: #4098ff;
  border-radius: 2rem;
  height: 0.1rem !important;
  width: 1.6rem !important;
  margin-left: 0.44rem !important;
}
/deep/.ivu-tabs-bar {
  border: none !important;
  margin-bottom: 0 !important;
}
/deep/ .ivu-tabs-nav {
  margin-left: 4.32rem;
}
.case-right2 {
  top: 1.8rem;
}
.case-right {
  top: 0.38rem;
}
.case-right,
.case-right2 {
  position: absolute;
  right: 0.7rem;
  display: inline-flex;
  .item {
    margin-left: 0.8rem;
    display: flex;
    align-items: center;
    img {
      width: 0.34rem;
      height: 0.34rem;
      margin-right: 0.2rem;
    }
  }
}
/deep/ .ivu-tabs-tabpane {
  padding-top: 0.6rem;
  background-color: #fff;
}
/deep/ .ivu-timeline-item-content {
  width: calc(100% - 0.6rem);
}
</style>


