<template>
  <div class="case-main" :style="caseMainStyl" ref="caseMain">
    <!-- 患者信息弹框 -->
    <PatientInfo
      @close="closePatient"
      :patient-data="patientData"
      :patient-show="patientInfoShow"
    ></PatientInfo>
    <!-- <div class="case-main-span">
      <span v-if="resCase.name && resCase.name != '不限'"
        >/ {{ resCase.name }}
      </span>
      <span v-if="resCategory && resCategory != '不限'">
        /{{ resCategory }}
      </span>
      <span v-if="thinkSex.name && thinkSex.name != '不限'"
        >/{{ thinkSex.name }}
      </span>
      <span v-if="thinkAge && thinkAge.length > 0">
        <span v-if="thinkAge[0] != '不限'">/</span>
        <span v-for="(it, index) in thinkAge" :key="index">
          <span v-if="it !== '不限'">
            {{ it }}<span v-if="index !== thinkAge.length - 1">,</span></span
          >
        </span>
      </span>
    </div> -->
    <div class="chat">
      <Card
        class="chat-card"
        :style="chatCardStyl"
        v-show="mainList && mainList.length > 0 && it.question_type == 1"
        :bordered="false"
        v-for="(it, index) in mainList"
        :key="index"
        @click.native="Interrogation(it, 'startTrain', 0)"
      >
        <div style="margin-left: 12px;" class="chat-card-case-flex">
          <div
            :class="
              it.degree ? `chat-card-case${it.degree}` : 'chat-card-case0'
            "
            class="chat-card-case"
            style="border-top-right-radius:0;border-bottom-right-radius:0;width: 32px !important;height: 20px;font-size: 14px;line-height:20px;"
          >
            {{ degreeList[it.degree - 1] }}
          </div>
          <span style="width: 90%;" class="chat-card-title">{{ it.symptom }}</span>
        </div>
        <div class="chat-card-list">
          <img
            @click="patient(it)"
            class="chat-card-list-img"
            :src="it.patient_head_portrait_url"
            alt=""
          />
          <div class="chat-card-list-p">
            <h3 class="chat-card-list-name">
              {{ it.patient_name }}
              <!-- <img :src='datas' /> -->
            </h3>
            <p class="chat-card-list-sex">
              <span>{{ it.sex }}</span> | <span>{{ it.nation }}</span> |
              <span>{{ it.patient_age }}{{changeAgeType(it.patient_age_type)}}</span>
            </p>
          </div>
          <!-- <div class="chat-card-list-btn-list">
               <Button v-if="it.state<1" class="chat-card-list-btn-1 chat-card-list-btn cart-card-start-btn" @click="Interrogation(it,'startTrain',0)" >开始{{title}}</Button>
               <div v-else>
                  <Button  @click="Interrogation(it,'reStartTrain',0)" class="chat-card-list-btn cart-card-restart-btn"  >重新{{title}}</Button>
                  <Button @click="Interrogation(it,'continueTrain',0)" class="chat-card-list-btn cart-card-start-btn" >继续{{title}}</Button>
               </div>
            </div> -->
          <!-- <div class="last-practice" v-if="it.submit_time">
              <p><span>上次{{title}}时间：</span><span>{{it.submit_time}}</span></p>
              <p><span>上次{{title}}成绩：</span><span class="last-practice-scores">{{it.score_state ? it.score : '未评'}}分</span></p>
            </div> -->
        </div>
      </Card>
    </div>
    <div style="clear: both;"></div>
    <!-- 分页 -->
    <Page
      class="case-main-pages"
      :current="pageNum"
      @on-change="getCurrent"
      :page-size="size"
      :total="totals"
    />
  </div>
</template>
<style scoped>
@import "./index.css";
</style>
<script>
import types from "@/types";
import { mapState } from "vuex";
import PatientInfo from "../PatientInformation/index";
import datas from "_static/Icon/data.png";
import { getData } from "@/api/data";
import { postData } from "@/api/postData";
import imgUrl from "_conf/media";
export default {
  components: { PatientInfo },
  props: {
    resCase: {
      ...types.PropsObject('"不限"'),
    },
    resCategory: {
      ...types.PropsString('"不限"'),
    },
  },
  data() {
    return {
      patientInfoShow: false,
      chatCardStyl: {},
      patientData: {},
      mainList: [],
      pageNum: 1,
      patientGender: "",
      ages: "",
      imgUrl,
      search: "",
      degreeList: ["简单", "适中", "困难"],
      datas,
      count: 0,
      totals: 1,
      size: 9,
      caseMainStyl: {},
      title: "",
    };
  },
  computed: {
    ...mapState({
      thinkSearch: (state) => state.think.thinkSearch,
      thinkSex: (state) => state.think.thinkSex,
      thinkAge: (state) => state.think.thinkAge,
    }),
    ...mapState(["SECREEN_WIDTH"]),
  },
  watch: {
    $route(_new) {
      if (_new.path === "/thinking-training") this.getCase(this.getData());
      this.title = this.$route.path === "/thinking-training" ? "练习" : "作业";
    },
    SECREEN_WIDTH(_new) {
      this.pageNum = 1;
      this.setSize(_new);
    },
    //筛选 症状难易度
    resCase(newVal) {
      this.pageNum = 1;
      this.resCase = newVal;
      this.getCase(this.getData());
    },
    // 筛选 科别
    resCategory(newVal) {
      this.pageNum = 1;
      this.resCategory = newVal;
      this.getCase(this.getData());
    },
    // 获取 年龄筛选条件
    thinkAge(_new) {
      console.log(_new);
      this.pageNum = 1;
      this.ages = [];
      if (!_new.includes("不限")) {
        _new.forEach((it, i) => {
          if (it == "0-5") {
            this.ages.push(1)
          }
          if (it == "6-15") {
            this.ages.push(2)
          }
          if (it == "16-25") {
            this.ages.push(3)
          }
          if (it == "26-50") {
            this.ages.push(4)
          }
          if (it == "50") {
            this.ages.push(5)
          }
        });
      }
      if (this.count) this.getCase(this.getData());
    },
    // 获取 性别筛选条件
    thinkSex(_new) {
      this.pageNum = 1;
      this.patientGender =
        _new.name == "不限" ? "" : _new.name == "男" ? 1 : 2;
      if (this.count) this.getCase(this.getData());
    },
    // 获取 症状关键字
    thinkSearch(_new) {
      this.pageNum = 1;
      this.search = _new;
      this.getCase(this.getData());
    },
  },
  beforeDestroy() {
    this.$refs.caseMain = null;
    this.mainList = null;
    this.getCase = null;
    this.Interrogation = null;
    this.getData = null;
    this.mainList = null;
    this.patientData = null;
  },
  methods: {
    changeAgeType(type){
        switch (type) {
          case 1:
            return '岁' 
          case 2:
            return '月' 
          case 3:
            return '周' 
          case 4:
            return '日' 
        }
    },
    setSize(_new) {
      let size = _new * 0.21 > 300 ? _new - 350 : _new * 0.79 - 50;
      let num = Number.parseInt(size / 300);
      this.size = num * 4;
      let w = (size - 370 * (this.size / 3)) / 2;
      let wid = w < 25 ? 25 : w;
      this.chatCardStyl = { width: `calc(100% /${num} - 10px` };
      this.getCase(this.getData());
    },
    isNo(val) {
      return val !== "不限" ? val ? val : null : null;
    },
    // 获取 筛选条件
    getData() {
      let age = this.ages && this.ages.length > 0 ? this.ages : "";
      let d = this.resCase.case ? this.resCase.case : "";
      return {
        page_num: this.pageNum,
        page_size: this.size,
        degree: d ? d : null,
        keyword: this.search ? this.search : null,
        patient_division: this.isNo(this.resCategory),
        patient_gender: this.isNo(this.patientGender),
        age_arr: age ? age : null,
        question_type:1
      };
    },
    getCurrent(val) {
      this.pageNum = val;
      this.getCase(this.getData());
    },
    closePatient(val) {
      this.patientInfoShow = val;
    },
    patient(val) {
      this.patientData = val;
      this.patientInfoShow = true;
    },
    //获取 患者列表
    getCase(data) {
      postData("/v1/exercise/getExerciseList", data).then((res) => {
        this.mainList = res.data.list;
        if (res.data && res.data.list && res.data.list.length > 0) {
          this.count = 1;
          this.mainList.map((it) => {
            it.sex = it.patient_gender == "1" ? "男" : "女";
          });
          this.totals = res.data.count;
        }
      });
    },
    // 重新/开始/继续练习
    Interrogation(it, url, type) {
      let d = { case_id: it.id };
      if (type === 0) d.type = type;
      postData(`/v1/exercise/${url}`, d).then((res) => {
        if (res) {
          // 默认到问诊页面
          let _u = "interrogation";
          /* 继续练习 */
          if (url == "continueTrain") {
            _u = this.$config.nextStep(res.data[0].operate_state);
            this.$emit("thinking-img", it, _u);
          }
          if (this.$route.path === "/thinking-training") {
            //练习
            localStorage.setItem("NineStrokesType", "0");
            // 练习引导页
            this.$emit("thinking-img", it, _u);
          } else if (this.$route.path === "/task-training") {
            //作业
            localStorage.setItem("NineStrokesType", "2");
            this.$router.replace({ path: `/task/${it.id}/${_u}` });
          }
          localStorage.setItem("InterrogationName", JSON.stringify(it));
        }
      });
    },
  },
  mounted() {
    this.title = this.$route.path === "/thinking-training" ? "练习" : "作业";
    if (this.SECREEN_WIDTH) this.setSize(this.SECREEN_WIDTH);
    this.$store.commit("AGE", ["不限"]);
  },
};
</script>
