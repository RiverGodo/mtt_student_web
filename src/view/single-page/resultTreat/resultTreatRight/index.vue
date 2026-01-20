<template>
  <div class="treat-right">
    <div class="treat-right-title">
      <Divider>治疗方案</Divider>
    </div>
    <div class="treat-right-content">
      <div class="treat-right-content-yes" :style="heightStyl">
        <div class="content-right-method">病人处理：{{resultMethod}}</div>
        <div
          class="content-right-treat"
          v-for="(item, index) in list"
          :key="index"
          @click="edit(item)"
        >
          <div class="content-right-treat-title">
            <div class="right-treat-title-name">{{title(item)}}</div>
            <img
              class="right-treat-title-img"
              v-if="!item.treatment_principle"
              @click.stop="deletes(item,index)"
              :src="waste"
              alt
            />
          </div>
          <div class="content-right-treat-measure" v-if="item.item_name">
            <div class="right-treat-measure-nums">方式：{{item.item_name}}</div>
          </div>
          <div class="content-right-treat-measure" v-else-if="item.operation_name">
            <div class="right-treat-measure-nums">理由：{{item.use_reason}}</div>
          </div>
          <div class="content-right-treat-measure" v-else-if="item.treatment_principle">
            <div class="right-treat-measure-nums">原则：{{item.treatment_principle}}</div>
          </div>
          <div class="content-right-treat-measure" v-else-if="item.suggestion">
            <div class="right-treat-measure-nums">内容：{{item.suggestion}}</div>
          </div>
          <div class="content-right-treat-measure" v-else>
            <div
              class="right-treat-measure-nums"
              v-if="item.nursing_routine"
            >常规：{{item.nursing_routine}}</div>
            <div class="right-treat-measure-nums" v-if="mealNames(item)">膳食：{{mealNames(item)}}</div>
            <div
              v-if="item.posture_name ||item.drug_method_name"
              class="right-treat-measure-nums"
            >{{item.nursing_grade?nurseTitle[2]:drugTitle[1]}}：{{item.nursing_grade?item.posture_name:item.drug_method_name}}</div>
            <div
              v-if="item.nursing_item_names ||item.drug_use_dose"
              class="right-treat-measure-nums"
              :style="item.nursing_grade? 'min-width:4rem' : 'margin-right:0.4rem'"
            >{{item.nursing_grade?nurseTitle[0]:drugTitle[0]}}：{{item.nursing_grade? item.nursing_item_names:item.drug_use_dose}}</div>
            <div 
              v-if="item.operation_names ||item.drug_interval_name"
              class="right-treat-measure-nums" style="margin-right: 0.6rem;">
              {{item.nursing_grade?nurseTitle[1]:drugTitle[2]}}：
              {{item.nursing_grade?item.operation_names:item.drug_interval_name}}
            </div>
            <div v-if="item.nursing_grade" class="right-treat-measure-nums" style="margin-right: 0.6rem;">
              {{item.nursing_grade?nurseTitle[3]:''}}：
              {{item.nursing_grade?item.reason:''}}
            </div>
          </div>
          <div v-if="item.use_reason" class="content-right-treat-measure">
              <div class="right-treat-measure-nums">理由：{{item.use_reason}}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import types from "@/types";
import noneMethod from "_static/Icon/14-1.png";
import waste from "_static/Icon/17-3.png";
import { getData } from "@/api/data";
import { deleteNursePlan, postData } from "@/api/postData";
import { mapState } from "vuex";
export default {
  name: "index",
  props: {
    drugContent: types.PropsArray(),
    changeNurse: types.PropsBoolean(),
  },
  data() {
    return {
      noneMethod,
      waste,
      methodList: [],
      resultMethod: "",
      heightStyl: {},
      nurseTitle: ["项目", "操作", "体位", "理由", ""],
      drugTitle: ["剂量", "用法", "时间间隔"],
      handleWay: [],
      list: [],
    };
  },
  computed: {
    ...mapState(["SECREEN_HEIGTH"]),
  },
  watch: {
    changeNurse() {
      this.getDataList();
    },
    SECREEN_HEIGTH() {
      this.setHeightStyl();
    },
    methodList() {
      this.list = [];
      if (this.methodList.length > 0) {
        this.methodList.map((t) => {
          if (t) {
            new Promise((resolve, reject) => {
              if (this.setDataInit(t, "treatment_principle"))
                this.list.push(this.setDataInit(t, "treatment_principle"));
              resolve();
            })
              .then(() => {
                if (this.setDataInit(t, "nursing_grade"))
                  this.list.push(this.setDataInit(t, "nursing_grade"));
                return true;
              })
              .then(() => {
                if (this.setDataInit(t, "drug_type"))
                  this.list.push(this.setDataInit(t, "drug_type"));
                return true;
              })
              .then(() => {
                if (this.setDataInit(t, "operation_name"))
                  this.list.push(this.setDataInit(t, "operation_name"));
                return true;
              })
              .then(() => {
                if (this.setDataInit(t, "suggestion"))
                  this.list.push(this.setDataInit(t, "suggestion"));
                return true;
              })
              .then(() => {
                if (this.setDataInit(t, "item_name"))
                  this.list.push(this.setDataInit(t, "item_name"));
                return true;
              });
          }
        });
      } else this.list = [];
    },
  },
  methods: {
    setDataInit(t, filed) {
      if (t && typeof t == "object" && t.hasOwnProperty(filed) && t[filed])
        return t;
    },
    mealNames(it) {
      let d = it.meal_names;
      return d && d.length > 0 ? d.join(",") : "";
    },
    //删除
    deletes(item, index) {
      let url = item.operation_name
        ? "train/delOperationPlan"
        : item.suggestion
        ? "train/doSuggestion"
        : item.nursing_grade
        ? "train/delNursePlan"
        : item.item_name
        ? "train/delOtherPlan"
        : "train/delTreatPlan";
      let d = item.suggestion
        ? { suggestion: "", id: item.id }
        : { id: item.id };
      postData(url, d).then((res) => {
        if (res.res_code == 1) {
          this.list.splice(index, 1);
          // this.methodList.map((t) => {
          //   if(t.id === item.id) {
          //     console.log(t,item,'ttt');
          //   }
          // })
          this.$emit("edit", false);
        }
      });
    },
    title(item) {
      if (item.treatment_principle) {
        return "处置原则";
      } else if (item.operation_name) {
        return "手术" + "：" + item.operation_name;
      } else if (item.suggestion) {
        return "建议";
      } else if (item.item_name) {
        return "其他"
        }else {
        let t = item.nursing_grade ? "" : item.drug_type;
        let d = item.nursing_grade ? item.nursing_grade : item.drug_name;
        if (t && d) return t + "：" + d;
        else if (d) return d;
        return "";
      }
    },
    edit(item) {
      this.$emit("edit", item);
    },
    handLeArr(d, filed) {
      if (Array.isArray(d[filed]) && d[filed].length > 0)
        d[filed] = d[filed].join(",");
      return d;
    },
    postD(url) {
      postData(url).then((res) => {
        if (res.res_code == 1 && res.data) {
          if (url == "train/getHandleWay") {
            let d = res.data;
            this.methodList = [
              ...this.methodList,
              { suggestion: d.suggestion, id: d.id },
            ];
            this.methodList = [
              ...this.methodList,
              {
                treatment_principle: d.treatment_principle,
                id: d.id,
                patient_handle_way: d.patient_handle_way,
              },
            ];
          } else {
            if (Array.isArray(res.data))
              this.methodList = [...this.methodList, ...res.data];
            else this.methodList = [...this.methodList, res.data];
          }
        }
      });
    },
    // 查询护理方案和治疗方案
    getDataList() {
      this.methodList = [];
      getData("train/getNursePlan").then((res) => {
        if (res.res_code == 1) {
          if (res.data) {
            this.handLeArr(res.data, "nursing_item_names");
            this.handLeArr(res.data, "operation_names");
            this.methodList = [...this.methodList, res.data];
          }
        }
      });
      getData("train/getTreatPlan").then((res) => {
        if (res.res_code == 1 && res.data) {
          this.methodList = [...this.methodList, ...res.data];
        }
      });
      getData("train/getOtherPlan").then((res) => {
        if (res.res_code == 1 && res.data) {
          this.methodList = [...this.methodList, ...res.data];
        }
      })
      this.postD("train/getHandleWay");
      this.postD("train/getOperationPlan");
    },
    // 判断是否病人处理方式
    getMethod() {
      postData("train/getHandleWay").then((res) => {
        if (res.res_code == 1) {
          $ResultTreatId.$emit("ResultTreatId", res.data.id);
          if (res.data.patient_handle_way == "AmbulatoryTreatment")
            this.resultMethod = "作为患者治疗";
          else this.resultMethod = "收患者入院治疗";
        }
      });
    },
    setHeightStyl() {
      this.heightStyl = { height: this.SECREEN_HEIGTH - 130 + "px" };
    },
  },
  created() {
    this.setHeightStyl();
  },
  mounted() {
    this.getMethod();
    this.getDataList();
  },
};
</script>

<style scoped lang="less">
@import "./index.less";
</style>
