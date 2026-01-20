<template>
  <div class="doing_exercise">
    <div class="left" :style="{ backgroundImage: `url(${bg_png})` }">
      <div class="scene">
        <div class="title"><span>#</span> 场景描述</div>
        <!-- <div class="info position">地点：神经内科急诊室</div> -->
        <!-- <div class="info time">时间：夜间12点</div> -->
        <div class="info">{{ currentCaseDetail.study_purpose }}</div>
      </div>
      <div class="line"></div>
      <div class="scene">
        <div class="title"><span>#</span> 患者情况</div>
        <div class="info">
          {{ currentCaseDetail.cardinal_symptom }}
        </div>
      </div>
      <div class="line"></div>
      <div class="scene">
        <div class="question_selected_wrapper">
          <div
            class="question"
            v-for="(item,index) in questionStateList"
            :key="'questionState'+index"
          >
            <div
              v-if="
                item.question_index == currentQuestionInfo.question_index &&
                !hasHistory
              "
              :style="[
                {
                  width: '100%',
                  height: '100%',
                  textAlign: 'center',
                  lineHeight: '33px',
                  background: '#4098FF',
                  color: '#ffffff',
                },
              ]"
              
            >
              {{ item.question_index }}
            </div>
            <div
              v-else
              :style="[
                { background: item.background },
                {
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  textAlign: 'center',
                  lineHeight: '33px',
                },
              ]"
              @click="changeQuesPage(index)"
            >
              <img
                :src="item.tag"
                alt=""
                srcset=""
                style="width: 15px; position: absolute; bottom: 0; right: 0"
              />
              {{ item.question_index }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="right">
      <div class="clock" v-if="usedTime - limitTime < 0">
        <img class="clock_png" :src="clock" alt="" />
        <div class="time">{{ usedTime | formateTime }}</div>
      </div>
      <div class="clock" v-else>
        <img class="clock_png" :src="timeout" alt="" />
        <div class="time_out">{{ usedTime | formateTime }}</div>
      </div>
      <div class="question_right">
        <div class="title" ref="titleRef">
          {{ currentQuestionInfo.question_index }}、{{
            currentQuestionInfo.type | setQuestionType
          }}{{ currentQuestionInfo.question }}
        </div>
        <div class="options" :style="{height:`calc(100vh - ${titleDomHeight+ 80}px)`}">
          <!-- 未作答选项部分 -->
          <template v-if="currentQuestionInfo.options && !hasHistory">
            <div
              class="option_item"
              v-for="(item, index) in currentQuestionInfo.options"
              :key="'options'+item.id"
              @click="selectCurrentOption(item)"
            >
              <div class="status" v-if="!item.is_select"></div>
              <img v-else width="22" :src="select" alt="" />
              <div class="option">
                {{ index | setCurrentOption }}  {{ item.content }}
              </div>
            </div>
          </template>
          <!-- 答案选项部分 -->
          <template v-if="currentQuestionInfo.options && hasHistory">
            <div
              v-for="(item, index) in currentQuestionInfo.options"
              :key="'options'+item.id"
            >
              <div class="option_item">
                <div v-if="getQuestionSelectState(item)">
                  <!-- 选对了 -->
                  <img
                    v-if="item.type == 1"
                    width="22"
                    :src="answer_select"
                    alt=""
                  />
                  <!-- 选错的 -->
                  <img
                    v-if="item.type == 0"
                    width="22"
                    :src="error_select"
                    alt=""
                  />
                  <img
                    v-if="item.type == -1"
                    width="22"
                    :src="error_select"
                    alt=""
                  />
                </div>
                <div v-else>
                  <!-- 空选项 -->
                  <div class="status" v-if="item.type == -1"></div>
                  <!-- 漏选，应该是对的 -->
                  <img
                    v-if="item.type == 1"
                    width="22"
                    :src="answer_unselect"
                    alt=""
                  />
                  <div class="status" v-if="item.type == 0"></div>
                </div>
                <div class="option">
                  {{ index | setCurrentOption }}{{ item.content }}
                </div>
              </div>
              <div class="analyse" v-if="isShowAnalyse">
                <span style="font-weight: bold">解析：</span>
                {{ item.explain }}
              </div>
            </div>
          </template>
          <template v-if="hasHistory">
            <div class="answer_wrapper">
              <div>
                您的答案：
                <span
                  v-for="(item, index) in myAnswerArr"
                  :key="index"
                  :style="{ color: item.is_right ? '#333' : '#D05F00 ' }"
                  >{{ item.option
                  }}{{ index == myAnswerArr.length - 1 ? "" : "、" }}</span
                >
              </div>
              <div>
                正确答案：
                <span v-for="(item, index) in correctAnswerArr" :key="index"
                  >{{ item.option
                  }}{{ index == correctAnswerArr.length - 1 ? "" : "、" }}</span
                >
              </div>
            </div>
            <div class="importants_wrapper">
              <span style="color: #f45a07;font-weight:700">考点：</span>
              {{ currentQuestionInfo.exam_point }}
            </div>
          </template>
          <!-- 解析部分 -->
          <!-- <div
            class="question_item analyse_wrapper"
            v-for="i in 10"
            :key="i + '222'"
          >
            <div class="option_item">
              <div class="status"></div>
              <div class="option">
                A
                头痛的起病速度头痛的起病速度头痛的起病速度头痛的起病速度头痛的起病速度头痛的起病速度头痛的起病速度
              </div>
            </div>
            <div class="analyse">
              通过对头痛患者的问诊，初步建立头痛的临床诊断思路。通过对头痛患者的问诊，初步建立头痛的临床诊
            </div>
          </div> -->
        </div>
      </div>
      <div class="bottom_summit" v-if="!hasHistory">
        <div class="ensure_btn" v-if="canSubmit" @click="submitAnswer">
          确定
        </div>
        <div class="ensure_btn ensure_btn_opacity" v-else>确定</div>
        <div
          class="pre_question_btn"
          v-if="currentQuestionInfo.question_index != 1"
          @click="getPreQuestion"
        >
          上一题
        </div>
      </div>
      <div class="bottom_summit_done" v-else>
        <div class="left_group">
          <div
            class="left_btn analyse_btn"
            @click="isShowAnalyse = !isShowAnalyse"
          >
            {{ !isShowAnalyse ? "查看" : "收起" }}解析
          </div>
          <div v-if="currentQuestionInfo.outline_node_id && currentQuestionInfo.outline_node_id != '0'" @click="seeOutline(currentQuestionInfo.outline_node_id)" class="left_btn outline_btn">查看提纲</div>
        </div>
        <div class="right_group">
          <div
            class="right_btn pre_question_btn"
            v-if="currentQuestionInfo.question_index != 1"
            @click="getPreQuestion"
          >
            上一题
          </div>
          <div
            class="right_btn next_question_btn"
            v-if="
              currentQuestionInfo.max_question_index !=
              currentQuestionInfo.question_index
            "
            @click="getNextQuestion"
          >
            下一题
          </div>
          <div class="right_btn end_question_btn" v-else @click="endExercise">
            结束
          </div>
        </div>
      </div>
    </div>
    <endModal ref="endModalRef" :result="exerciseResult" />
    <outline ref="outline"></outline>
  </div>
</template>

<script>
import { postData } from "../../../api/postData";
import clock from "_static/Icon/clock.png";
import timeout from "_static/Icon/timeout.png";
import select from "_static/Icon/select.png";
import answer_select from "_static/Icon/answer_select.png";
import answer_unselect from "_static/Icon/answer_unselect.png";
import error_select from "_static/Icon/error_select.png";
import endModal from "./components/end-modal.vue";

import bg_png from "_static/exercise/exercise_bg.png";
import error_png from "_static/exercise/exercise_error_tag.png";
import right_png from "_static/exercise/exercise_right_tag.png";
import outline from "./components/ouline"
const OPTIONS = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];
// 当前是第几道题，题目的id，剩余时间，已用时间
const CURRENT_THEORY_QUESTION_INDEX = "currentTheoryQuestionIndexLocal";
const CURRENT_THEORY_QUESTION_ID = "currentTheoryQuestionIdLocal";
const CURRENT_THEORY_QUESTION_USED_TIME = "currentTheoryQuestionUsedTimeLocal";

export default {
  name: "doingExercise",
  data() {
    return {
      clock,
      timeout,
      select,
      answer_select,
      answer_unselect,
      error_select,
      bg_png,
      error_png,
      right_png,
      question_index: 1,
      // 左侧题号状态
      questionStateList: [
        // {
        //   question_index: 1,
        //   is_right: true,
        // },
      ],
      hasHistory: false,
      isShowAnalyse: false,
      canSubmit: false,
      currentCaseDetail: {},
      currentQuestionInfo: {},
      myAnswerArr: [],
      correctAnswerArr: [],
      usedTime: 0, // 已用时间
      limitTime: 0, // 限时
      exerciseResult: {},
      timer: null,
      titleDomHeight:0,
      canGetNextQuestion: true,
    };
  },
  components: {
    endModal,
    outline
  },
  mounted() {
    this.student_examine_id = +this.$route.query.student_examine_id;
    this.limitTime = +this.$route.query.time_limit * 60;
    this.case_id = +this.$route.query.case_id;
    this.question_index =
      +this.getFromLocal(CURRENT_THEORY_QUESTION_INDEX) || 1;
    this.usedTime = +this.getFromLocal(CURRENT_THEORY_QUESTION_USED_TIME) || 0;
    this.init();
  },
  methods: {
    init() {
      this.timeAdd();
      this.getTheoryQuestion();
      this.getTheoryDetail();
    },
    changeQuesPage(index){
      console.log(index);
      this.currentQuestionInfo.question_index = index + 1
      this.question_index = index + 1
      this.getTheoryQuestion()
    },
    //查看提纲
    seeOutline(line){
      this.$refs.outline.showModals(line)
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
    // 获取题目
    getTheoryQuestion() {
      this.canGetNextQuestion = false;
      // 清空正确选项列表
      this.correctAnswerArr = [];
      let params = {
        type: 1,
        student_examine_id: this.student_examine_id,
        question_index: this.question_index,
      };
      postData("v1/theory/getQuestion", params)
        .then((res) => {
          if (res.res_code === 1) {
            // 将选项添加是否已选的状态
            let options = res.data.options;
            let optionMap = {};
            options.forEach((item) => {
              optionMap[item.id] = item;
              item.is_select = false;
              // 将正确的选项加入到 correctAnswerArr
              if (item.type == 1) {
                this.correctAnswerArr.push({
                  option: OPTIONS[item.option - 1],
                  id: item.id,
                });
              }
            });

            // 整理自己答案
            let history = res.data.history;
            this.hasHistory = JSON.stringify(history) == "{}" ? false : true;
            this.myAnswerArr = [];
            if (history.case_theory_options_id) {
              history.case_theory_options_id.forEach((item) => {
                this.myAnswerArr.push({
                  option: OPTIONS[optionMap[item].option - 1],
                  is_right: optionMap[item].type == 1 ? true : false,
                });
              });
            }
            // 本地存储
            this.saveToLocal(
              CURRENT_THEORY_QUESTION_INDEX,
              res.data.question_index
            );
            this.saveToLocal(CURRENT_THEORY_QUESTION_ID, res.data.id);
            this.currentQuestionInfo = res.data;
          } else if (res.res_code === -1002) {
            console.log("没有找到该题目");
            this.$Message.error("没有找到该题目!");
          }
          this.$nextTick(() => {
            this.titleDomHeight = this.$refs.titleRef.offsetHeight
          });
          this.canGetNextQuestion = true;
        })
        .catch((e) => {
          this.canGetNextQuestion = true;
        });
    },
    // 收起解析
    closeAnalyse() {
      this.isShowAnalyse = false;
    },
    // 获取下一题
    getNextQuestion() {
      if (
        this.canGetNextQuestion &&
        this.question_index == this.currentQuestionInfo.question_index
      ) {
        this.question_index++;
        this.closeAnalyse();
        this.getTheoryQuestion();
      }
    },
    // 获取上一题
    getPreQuestion() {
      if (
        this.canGetNextQuestion &&
        this.question_index == this.currentQuestionInfo.question_index
      ) {
        this.question_index--;
        this.closeAnalyse();
        this.getTheoryQuestion();
      }
    },
    // 清空当前所有选项的选择状态
    clearOptionsSelected() {
      this.currentQuestionInfo.options.forEach((item) => {
        item.is_select = false;
      });
    },
    // 选择选项
    selectCurrentOption(option) {
      // 先判断是单选还是多选
      let type = this.currentQuestionInfo.type; // 1单选 2 多选
      let id = option.id;
      if (type === 1) {
        this.clearOptionsSelected();
      }
      option.is_select = !option.is_select;
    },
    // 提交答案
    submitAnswer() {
      let params = {
        options: [],
        student_examine_id: this.student_examine_id,
        question_id: this.currentQuestionInfo.id,
      };
      this.currentQuestionInfo.options.forEach((item) => {
        if (item.is_select) {
          params.options.push(item.id);
        }
      });
      postData("v1/theory/submitOptions", params).then((res) => {
        if (res.res_code === 1) {
          this.getTheoryQuestion();
        }
      });
    },
    // 根据历史，判断当前选项是否已选择，是否正确，
    getQuestionSelectState(val) {
      let hasSelectedOptionArr = this.currentQuestionInfo.history
        .case_theory_options_id;
      let is_select =
        hasSelectedOptionArr.indexOf(val.id) === -1 ? false : true;
      return is_select;
    },
    // 获取历史记录列表
    getTheoryHistoryList() {
      let params = {
        student_examine_id: this.student_examine_id,
      };
      postData("v1/theory/getHistoryList", params).then((res) => {
        if (res.res_code === 1) {
          // this.questionStateList
          let content = res.data.content;
          for (const key in content) {
            if (content.hasOwnProperty(key)) {
              const element = content[key];
              // console.log(element);
              let quesIndex = key || 0;
              this.questionStateList.splice(quesIndex - 1, 1, {
                is_right: element.is_right,
                question_index: quesIndex,
                background: element.is_right ? "#52C41A " : "#F45A07 ",
                tag: element.is_right ? right_png : error_png,
              });
            }
          }
        }
      });
    },
    // 结束试卷
    endExercise() {
      let params = {
        student_examine_id: this.student_examine_id,
        accumulated_time: this.usedTime,
        type: 1,
      };
      postData("v1/theory/complete", params).then((res) => {
        if (res.res_code === 1) {
          this.exerciseResult = res.data;
          this.$refs.endModalRef.show = true;
        }
      });
    },
    // 计时器自增
    timeAdd() {
      this.timer = setTimeout(() => {
        this.usedTime += 1;
        if (this.usedTime % 5 == 0) {
          this.saveToLocal(CURRENT_THEORY_QUESTION_USED_TIME, this.usedTime);
        }
        this.timeAdd();
      }, 1000);
    },
    // 本地存储
    saveToLocal(key, val) {
      localStorage.setItem(key, val);
    },
    deleteFromLocal(key) {
      localStorage.removeItem(key);
    },
    getFromLocal(key) {
      return localStorage.getItem(key);
    },
  },
  computed: {},
  filters: {
    setCurrentOption(val) {
      return OPTIONS[val];
    },
    formateTime(result) {
      let m =
        Math.floor((result / 60) % 60) < 10
          ? "0" + Math.floor((result / 60) % 60)
          : Math.floor((result / 60) % 60);
      let s =
        Math.floor(result % 60) < 10
          ? "0" + Math.floor(result % 60)
          : Math.floor(result % 60);
      return m + ":" + s;
    },
    setQuestionType(type) {
      if (type == 1) {
        return "【单选】";
      }
      if (type == 2) {
        return "【多选】";
      }
      return "";
    },
  },
  watch: {
    "currentQuestionInfo.history": {
      handler(newVal, oldVal) {
        if (newVal) {
          // 构造左侧数据结构
          this.questionStateList = [];
          for (
            let index = 0;
            index < this.currentQuestionInfo.max_question_index;
            index++
          ) {
            this.questionStateList.push({
              question_index: index + 1,
              is_right: true,
              background: "transparent",
            });
          }
          this.getTheoryHistoryList();
        }
      },
      immediate: true,
    },
    "currentQuestionInfo.options": {
      handler(newVal, oldVal) {
        this.canSubmit = false;
        newVal.forEach((item) => {
          if (item.is_select) {
            this.canSubmit = true;
          }
        });
      },
      deep: true,
    },
  },
  beforeRouteEnter(to, from, next) {
    console.log(to, from, next);
    if (from.name == "theoreticalExerciseBefore") {
      // 清空本地缓存
      localStorage.removeItem(CURRENT_THEORY_QUESTION_INDEX);
      localStorage.removeItem(CURRENT_THEORY_QUESTION_ID);
      localStorage.setItem(CURRENT_THEORY_QUESTION_USED_TIME, 0);
    }
    next();
    // 在渲染该组件的对应路由被 confirm 前调用
    // 不能获取组件实例 `this`
    // 因为当钩子执行前，组件实例还没被创建
  },
  beforeDestroy() {
    this.timer = null;
  }
};
</script>

<style lang="less" scoped>
.doing_exercise {
  width: 100%;
  display: flex;
  .left {
    padding: 0 30px;
    flex-shrink: 0;
    width: 400px;
    // height: calc(100vh - 80px);
    height: 100%;
    overflow-y: auto;
    background-size: cover;
    // background: #4693ed;
    // background-image: url(bg_png);
    font-size: 16px;
    color: #ffffff;
    .scene {
      padding: 30px 0px;
      .title {
        display: flex;
        align-items: center;
        // padding: 0 30px;
        width: 100%;
        font-size: 20px;
        color: #ffffff;
        font-weight: bold;
        // text-align: center;
        span {
          margin-right: 5px;
          font-size: 28px;
          color: #4098ff;
        }
      }
      .info {
        margin-top: 15px;
        font-size: 16px;
        color: #ffffff;
      }
      .question_selected_wrapper {
        display: flex;
        flex-wrap: wrap;
        .question {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          border: 1px solid #ffffff;
          border-left: none;
          cursor: pointer;
        }
        .question:nth-child(9n + 1) {
          border-left: 1px solid #ffffff;
        }
        .question:nth-child(n + 10) {
          border-top: none;
        }
      }
    }
    .line {
      width: 100%;
      opacity: 0.3;
      border: 1px solid #ffffff;
    }
  }
  .right {
    position: relative;
    flex: 1;

    .clock {
      position: absolute;
      top: 15px;
      right: 0px;
      padding-left: 20px;
      padding-right: 20px;
      display: flex;
      align-items: center;
      // width: 100px;
      height: 34px;
      background: #ffffff;
      box-shadow: 0 0 5px 0 rgba(71, 76, 99, 0.2);
      border-radius: 100px 0 0 100px;
      .clock_png {
        margin-right: 10px;
        width: 19px;
        height: 19px;
      }
      .time {
        font-size: 18px;
        color: #333333;
      }
      .time_out {
        font-size: 18px;
        color: #f45a07;
      }
    }
    .question_right {
      padding: 0 0 0 40px;
      .title {
        padding: 40px 0 30px 0;
        font-size: 18px;
        color: #333333;
      }
      .options {
        // height: calc(100vh - 180px);
        overflow-y: auto;
        padding-bottom: 60px;
        .option_item {
          display: flex;
          align-items: flex-start;
          margin-top: 20px;
          cursor: pointer;
          .status {
            width: 22px;
            height: 22px;
            border-radius: 100%;
            border: 1px solid #cdced3;
          }
          .option {
            margin-left: 20px;
            font-size: 16px;
            color: #333333;
          }
        }
        .answer_wrapper {
          margin-top: 40px;
          padding: 10px 20px;
          background: #fcf7e7;
          border-radius: 2px;
          font-size: 16px;
          color: #333333;
        }
        .importants_wrapper {
          margin-top: 10px;
          padding: 10px 20px;
          font-size: 16px;
          // color: #f45a07;
          background: #f4f9ff;
          border-radius: 2px;
        }
        .analyse {
          margin-top: 10px;
          margin-bottom: 20px;
          padding: 10px 20px;
          background: #f4f9ff;
          border-radius: 2px;
          font-size: 16px;
          color: #004ca6;
        }
      }
    }
    .bottom_summit {
      position: absolute;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 60px;
      width: 100%;
      padding: 0 30px;
      border-top: 1px solid #ededed;
      .ensure_btn_opacity {
        opacity: 0.7;
      }
      .ensure_btn {
        width: 170px;
        height: 36px;
        line-height: 36px;
        background: #4098ff;
        border-radius: 2px;
        font-size: 16px;
        color: #ffffff;
        text-align: center;
        cursor: pointer;
      }
      .pre_question_btn {
        width: 170px;
        height: 36px;
        line-height: 36px;
        background: #ffffff;
        border: 1px solid #4098ff;
        border-radius: 2px;
        font-size: 16px;
        color: #4098ff;
        text-align: center;
        cursor: pointer;
      }
    }
    .bottom_summit_done {
      position: absolute;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 60px;
      width: 100%;
      padding: 0 30px;
      border-top: 1px solid #ededed;
      background: #fff;
      .left_group {
        display: flex;
        .left_btn {
          cursor: pointer;
          width: 120px;
          height: 36px;
          line-height: 36px;
          text-align: center;
        }
        .analyse_btn {
          background: #ffffff;
          border: 1px solid #4098ff;
          border-radius: 2px;
          font-size: 16px;
          color: #4098ff;
        }
        .outline_btn {
          margin-left: 10px;
          border: 1px solid #d05f00;
          border-radius: 2px;
          font-size: 16px;
          color: #d05f00;
        }
      }
      .right_group {
        display: flex;
        .right_btn {
          cursor: pointer;
          width: 170px;
          height: 36px;
          line-height: 36px;
          text-align: center;
        }
        .next_question_btn {
          margin-left: 10px;
          background: #4098ff;
          border-radius: 2px;
          font-size: 16px;
          color: #ffffff;
        }
        .end_question_btn {
          margin-left: 10px;
          background: #d05f00;
          border-radius: 2px;
          font-size: 16px;
          color: #ffffff;
        }
        .pre_question_btn {
          background: #ffffff;
          border: 1px solid #4098ff;
          border-radius: 2px;
          font-size: 16px;
          color: #4098ff;
        }
      }
    }
  }
}
</style>