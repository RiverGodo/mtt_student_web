<template>
  <div class="drug-content">
    <div class="drug-header" v-if="Title">{{Title}}</div>
    <div class="drug-main">
      <!-- <div v-if="change.name.includes('药')&&(!change.edit||change.boxRadio)&&drugShow" class="drug-main-left">
                <box-radio :valueList="drugCheckbox" class="drug-main-left-radios"
                           @radio-click="radiosClick"></box-radio>
      </div>-->
      <div class="drug-main-right">
        <div class="drug-main-right-modal" :style="drugMainStyl" v-if="change.name!='其他'">
          <div
            class="drug-main-right-modal-content"
            :class="handleClass"
            v-for="(item, index) in nursingList"
            :style="handleStyl(index)"
            :key="index"
            v-if="item.type!='hide'"
          >
            <div
              class="drug-main-right-modal-text"
              :style="operationName(index)"
              v-html="item.title"
            ></div>
            <input
              class="nurse-main-right-modal-input"
              v-model="drugContent[index]"
              v-if="item.type&&item.type==='hideInput'&&item.show"
              :placeholder="item.hint"
            />
            <input
              class="nurse-main-right-modal-input"
              :style="operationName(index)"
              v-model="drugContent[index]"
              v-else-if="item.type&&item.type==='input'"
              :placeholder="item.hint"
            />
            <!-- 护理常规 -->
            <!-- <Select v-model="drugContentRoutine" @on-query-change="routineChange" v-else-if="!item.type&&index !== nursingList.length - 1&&item.routine" :remote-method="remoteMethod1" :filterable="item.filterable" :placeholder="item.hint" remote class="drug-main-right-modal-select">
                             <Option class="drug-main-right-modal-option" v-for="(item1, index1) in routineList" :value="item1" :key="index1">{{ item1 }}</Option>
            </Select>-->
            <Select
              :ref="item.clearable ? 'filterSelect' : 'select'"
              v-model="drugContent[index]"
              @on-change="operationChange(item, index)"
              v-else-if="!item.type&&index !== nursingList.length - 1"
              :disabled="item.disabled"
              :style="multipleStyle"
              :filterable="item.filterable"
              :clearable="item.clearable"
              :placeholder="item.hint"
              :multiple="item.multiple"
              class="drug-main-right-modal-select"
            >
              <Option
                class="drug-main-right-modal-option"
                v-for="(item1, index1) in item.list"
                :value="item1.id"
                :key="index1"
              >{{ item1.name }}</Option>
            </Select>
            <textarea
              v-model="drugContent[index]"
              v-else-if="item.type!='hide'&&index == nursingList.length - 1"
              style="resize:none"
              class="drug-main-right-modal-textarea"
              :placeholder="item.hint"
            ></textarea>
          </div>
          <div v-if="nurseShow&&inputContent&&inputContent.length>0" class="input-content">
            <div
              class="nurse-main-right-modal-content nurse-content"
              v-for="(t,k) in inputContent"
              :key="k"
            >
              <div class="drug-main-right-modal-text">
                <span style="color: #EB0C0C">*</span>
                {{t.name}}操作内容
              </div>
              <input
                class="nurse-main-right-modal-input"
                v-model="inputList[k]"
                placeholder="请输入操作内容"
              />
            </div>
          </div>
        </div>
        <div class="drug-main-right-modal" :style="drugMainStyl" v-if="nurseShow && change.name!='其他'" >
          <div class="drug-main-right-modal-content modal-content">
            <div class="drug-main-right-modal-text">
              <span class="must-text">*</span>应用理由
            </div>
            <textarea
              v-model="nursingText"
              style="resize:none;width:80%"
              class="drug-main-right-modal-textarea"
              placeholder="请输入应用理由"
            ></textarea>
          </div>
        </div>
        <div v-if="change.name=='其他'" class="drug-main-right-modal">
          <div class="drug-main-right-modal-content modal-content">
            <div class="drug-main-right-modal-text">
              治疗名称：
            </div>
            <Select v-model="otherId" style="resize:none;width:80%" @on-change="changeOther">
                <Option v-for="item in otherList" :value="item.id" :key="item.id">{{ item.other_name }}</Option>
            </Select>
          </div>
          <div class="drug-main-right-modal-content modal-content">
            <div class="drug-main-right-modal-text">
              应用理由：
            </div>
            <Input v-model="otherReason" style="resize:none;width:80%" type="textarea" placeholder="请输入应用理由" />
          </div>
          <!-- <Form ref="formInline" :label-width="80">
            <FormItem prop="user" label="治疗名称：">
              <Select v-model="otherId" style="width:200px" @on-change="changeOther">
                <Option v-for="item in otherList" :value="item.id" :key="item.id">{{ item.other_name }}</Option>
              </Select>
            </FormItem>
            <FormItem prop="user" label="治疗名称：">
              <Input v-model="otherReason" type="textarea" placeholder="Enter something..." />
            </FormItem>
          </Form> -->
        </div>
        <Button class="drug-main-right-btn" type="primary" @click="addTreat(change.name)">应用</Button>
      </div>
    </div>
  </div>
</template>

<script>
import types from "@/types";
import { postData } from "@/api/postData";
import { getData } from "@/api/data";
import { mapState } from "vuex";
import boxRadio from "_c/boxRadio";

export default {
  name: "index",
  components: { boxRadio },
  props: {
    change: types.PropsObject(),
    modelList: types.PropsObject(),
    income: types.PropsBoolean(),
  },
  computed: {
    ...mapState(["SECREEN_HEIGTH"]),
  },
  data() {
    return {
      drugCheckbox: {},
      routineList: [],
      inputContent: [],
      inputList: [],
      drugInput: [
        {
          title: "药物名称",
          hint: "请选择",
          list: [],
          filterable: true,
          clearable: true,
        },
        { title: "药物用法", hint: "请选择", list: [] },
        { title: "药物剂量", hint: "请输入剂量", type: "input" },
        { title: "时间间隔", hint: "请选择时间间隔", list: [] },
        {
          title: "应用理由",
          hint: "请输入应用理由",
          list: ["理由1", "理由2", "理由3", "理由4"],
        },
      ],
      otherList:[],
      otherId:"",
      otherName:"",
      otherReason:"",
      operationInput: [
        { title: "手术名称", hint: "请输入手术名称", type: "input" },
        { title: "应用理由", hint: "请输入应用理由" },
      ],
      otherInput:[
        { title: "治疗名称", hint: "请输入治疗名称", type: "input" },
        { title: "应用理由", hint: "请输入应用理由" },
      ],
      principleInput: [{ title: "处置原则", hint: "请输入处置原则" }],
      proposalInput: [{ title: "建议", hint: "请输入建议内容" }],
      proposalInput: [{ title: "建议", hint: "请输入建议内容" }],
      nurseInput: [
        {
          title:
            '<span style="color: #EB0C0C;position: absolute;left: -0.16rem;">*</span>护理等级',
          hint: "请选择护理等级",
          clearable: true,
          list: [],
        },
        // {title: '护理常规', hint: "请输入护理常规", list:[], filterable: true, routine: true},
        { title: "护理常规", hint: "请输入护理常规", type: "input" },
        {
          title: "膳食",
          hint: "请选择膳食种类（多选）",
          list: [],
          multiple: true,
        },
        { title: "体位", hint: "请选择体位", list: [] },
        {
          title: "护理项目",
          hint: "请选择护理项目（多选）",
          list: [],
          multiple: true,
        },
        { title: "操作", hint: "请选择操作（多选）", list: [], multiple: true },
        // {title: '', hint: "请输入操作内容", type: "hideInput", show: false},
        { title: "应用理由", hint: "请输入应用理由", type: "hide" },
      ],
      drugShow: false,
      drugContent: [],
      changeNurse: false,
      nurseShow: false,
      drugContentRoutine: "",
      w73: "width: 73%",
      w80: "width: 73%",
      nurseName: "",
      resultTreatId: null,
      drugName: {},
      multipleStyle: {},
      nursingText: "",
      Title: "",
      operationData: {},
      drugList: "",
      drugMainLeftStyl: {},
      changeName: { 西药分类: "75%", 护理: "100%" },
      nursingList: [],
    };
  },
  created() {
    // 下拉框赋值
    this.getNurseList(1, 0);
    this.getNurseList(2, 2);
    this.getNurseList(3, 3);
    this.getNurseList(4, 4);
    this.getNurseList(5, 5);
    this.getDrugList(7, 1);
    this.getDrugList(8, 3);
  },
  computed: {
    ...mapState(["SECREEN_HEIGTH"]),
    handleClass() {
      return this.change.name !== "护理" && !this.change.name.includes("药")
        ? "modal-Operation"
        : this.nurseShow
        ? "modal-content"
        : "modal-content2";
    },
    drugMainStyl() {
      let w = document.documentElement.clientWidth;
      let c = w < 1441 ? "center" : "flex-start";
      return this.change.name.includes("药")
        ? `justify-content: ${c};`
        : "justify-content: center;";
    },
  },
  watch: {
    SECREEN_HEIGTH(_new) {
      this.drugMainLeftStyl = { height: _new - 142 + "px" };
    },
    income() {
      if (this.change.name.includes("药")) {
        this.Title = "请选择药品分类";
      } else {
        this.Title = "";
      }
    },
    // 监听二级列表change事件返回值
    modelList: {
      handler(_new) {
        this.drugShow = false;
        this.drugContent = [];
        // this.getDrug()
        // this.radiosClick(_new)
        this.drugName.secondId = _new.id;
        this.nurseName = _new.name;
        this.Title = _new.name;
      },
      immediate: true,
    },
    // 监听左侧侧边栏点击事件
    change(_new) {
      console.log("监听左侧侧边栏点击事件",_new)
      this.drugShow = false;
      this.nurseShow = _new.name == "护理" ? true : false;
      if (_new.name == "处置原则") {
        this.nursingList = this.principleInput;
        if (_new.edit) this.drugContent = [_new.treatment_principle];
        else this.drugContent = [];
      } else if (_new.name == "护理") {
        this.nursingList = this.nurseInput;
        if (_new.edit) {
          this.inputList = JSON.parse(_new.operation_content);
          this.drugContentRoutine = _new.nursing_routine;
          this.drugContent = [
            _new.nursing_grade_id,
            "",
            JSON.parse(_new.meals_ids),
            _new.posture_id,
            JSON.parse(_new.nursing_item_ids),
            JSON.parse(_new.operation_ids),
            _new.operation_content,
          ];
          this.nursingText = _new.reason;
        } else {
          this.drugContent = [];
          this.inputList = [];
          this.nursingText = "";
          this.drugContentRoutine = "";
          this.inputContent = [];
        }
      } else if (_new.name.includes("药")) {
        this.nursingList = this.drugInput;
        if (_new.edit) {
          // this.drugContent = [_new.drug_name, _new.drug_method_id, _new.drug_use_dose, _new.drug_interval_id, _new.drug_use_reason]
          this.drugContent = [
            _new.drug_id,
            _new.drug_method_id,
            _new.drug_use_dose,
            _new.drug_interval_id,
            _new.drug_use_reason,
          ];
          this.drugInput[0].list = [{ id: _new.drug_id, name: _new.drug_name }];
          this.drugInput[0].disabled = true;
          this.drugInput[0].clearable = false;
        } else {
          this.drugContent = [];
          this.drugInput[0].disabled = false;
          this.drugInput[0].clearable = true;
          this.Title = "请选择药品分类";
        }
      } else if (this.change.name == "手术") {
        
        this.nursingList = this.operationInput;
        if (_new.edit) {
          this.drugContent = [_new.operation_name, _new.use_reason];
        } else this.drugContent = [];
      } else if (this.change.name == "建议") {
        this.nursingList = this.proposalInput;
        if (_new.edit) this.drugContent = [_new.suggestion];
        else this.drugContent = [];
      }else if (this.change.name == "其他") {
        if(_new.edit){
           this.getOther('update')
        }
        //
        this.otherReason = _new.use_reason
        this.otherId = _new.item_id
        this.nursingList = this.otherInput;
        this.otherUpdateId = _new.id
        // console.log(_new,'_new')
        // if (_new.edit) {
        //   this.drugContent = [_new.operation_name, _new.use_reason];
        // } else this.drugContent = [];
      }
      this.drugCheckbox = {};
      // 一级分类id
      this.drugName.first_id = _new.id;
      this.drugList = _new.name.substring(0, 2);
    },
  },
  methods: {
    operationName(i) {
      return (this.nursingList[i].title == "手术名称" || this.nursingList[i].title == "治疗名称")
        ? "width:91%;margin-left: 4%;"
        : "";
    },
    handleStyl(index, type) {
      let w = document.documentElement.clientWidth;
      let wid = w < 1441 ? "100%" : "85%";
      let res =
        index == this.nursingList.length - 1
          ? this.change.name.includes("药")
            ? this.drugShow
              ? `width: ${wid}`
              : `width: ${wid}`
            : this.nurseShow
            ? this.w73
            : this.w80
          : "";
      return res;
    },
    operationChange(item, i) {
      if (item.title === "药物名称") {
        this.drugName = item.list[i];
        if(this.drugName.medicine_type == '西药'){
           this.drugName.first_id = 6
        }
        else if(this.drugName.medicine_type == '中药'){
          this.drugName.first_id = 9
        }
      }
      if (item.multiple) {
        this.$nextTick(() => {
          let doc = document.querySelectorAll(".modal-content")[i];
          let hei = doc.querySelector(
            ".drug-main-right-modal-select .ivu-select-selection"
          ).offsetHeight;
          let h = doc.offsetHeight;
          if (hei + 2 != h) {
            doc.style.height = `${hei + 2}px`;
          }
        });
      }
      if (item.title == "操作") {
        let d = [],
          da = [];
        d = this.drugContent[i];
        if (d.length > 0) {
          d.forEach((t, i) => {
            da[i] = { id: t, name: this.operationData[t] };
          });
        }
        this.inputContent = da;
      }
    },
    // 获取护理信息
    getNurseList(id, n) {
      getData("train/getTreatment", { treatment_category_id: id }).then(
        (res) => [
          res.data.map((item, index) => {
            if (n == 5) {
              let d = {};
              d[item.id] = item.name;
              this.operationData = { ...this.operationData, ...d };
            }
            this.nurseInput[n].list.push({ id: item.id, name: item.name });
          }),
        ]
      );
    },
    // routineChange(val){
    //   this.drugContentRoutine = val
    // },
    // remoteMethod1(keyWord){
    //   if(this.change.name == '护理'){
    //   postData('train/getNursingRoutines',{keyWord}).then((res) => {
    //     let arr = []
    //     res.data.map((item,index) => {
    //         arr.push(item.nursing_routine)
    //     })
    //     if(arr.length>0){
    //       this.$nextTick(() => {
    //         this.routineList = arr
    //         if(!arr.includes('keyWord')){ this.routineList.push(keyWord) }
    //       })
    //     }
    //   })
    //   this.drugContentRoutine = keyWord
    //   }
    // },
    // 获取药物信息
    getDrugList(id, n) {
      getData("train/getTreatment", { treatment_category_id: id }).then(
        (res) => [
          res.data.map((item, index) => {
            this.drugInput[n].list.push({ id: item.id, name: item.name });
          }),
        ]
      );
    },
    // 获取药品二级目录
    getDrug() {
      let data = {
        treatment_category_id: this.modelList.treatment_category_id,
        parent_id: this.modelList.id,
      };
      this.drugShow = true;
      getData("train/getTreatment", data).then((res) => {
        this.drugCheckbox = res;
      });
    },

    radiosClick(val) {
      // this.drugName.thirdId = val.id
      // let data = {
      //     category_id: val.id,
      //     keyword: '',
      //     medicine_type: this.change.id
      // }
      let data = {
        medicine_type: val.id,
      };
      postData("train/getMedicineList", data).then((res) => {
        if (res.res_code == 1) this.drugInput[0].list = res.data;
      });
    },
    getOther(type){
      console.log(type)
      this.otherType = type
      postData("train/getOtherPlanFromAdmin", {}).then((res) => {
        if (res.res_code == 1) this.otherList = res.data;
      })
    },
    changeOther(val){
      if(val){
        let filterArr = this.otherList.filter(item => item.id == val)
        if(filterArr.length > 0){
          this.otherReason = filterArr[0].reason_for_using
          this.otherName = filterArr[0].other_name
        }
      }
    },
    applicationDrug(drugContent) {
      this.$emit("application-drug", drugContent);
      this.drugContent = [];
    },
    reset(val) {
      switch (val.name) {
        case "处置原则":
          this.nursingList = this.principleInput;
          break;
        case "护理":
          this.nursingList = this.nurseInput;
          break;
        case "西药":
          this.nursingList = this.drugInput;
          break;
        case "中药":
          this.nursingList = this.drugInput;
          break;
        case "手术":
          this.nursingList = this.operationInput;
          break;
        case "建议":
          this.nursingList = this.proposalInput;
          break;
        case "其他":
          this.otherId=""
          this.otherReason = ""
          // this.nursingList = this.otherInput;
          break;
        default:
          break;
      }
      
      if(this.$refs.filterSelect && this.$refs.filterSelect.length > 0) this.$refs.filterSelect[0].clearSingleSelect()
      if(this.$refs.select && this.$refs.select.length > 0) this.$refs.select[0].clearSingleSelect()
      // if(this.$refs.select) this.$refs.select[1].clearSingleSelect()
    },
    add(url, treat, text) {
      postData(url, treat).then((res) => {
        if (res.res_code === 1) {
          this.$Message.success(res.msg);
          this.changeNurse = !this.changeNurse;
          this.$emit("change-nurse-list", this.changeNurse);
          this.inputContent = [];
          this.drugContent = [];
          this.drugContentRoutine = "";
          switch (this.change.name) {
              case "处置原则":
              case "建议":
              case "西药":
              case "中药":
              case "手术":
                  this.nurseShow = false
                  break;                 
              default:
                  this.nurseShow = true
                  break;
          }
            this.nursingList = []
          
          this.inputList = [];
          this.nursingText = [];
          this.Title = this.change.edit ? "" : text;
          setTimeout(()=>{
              this.reset(this.change) // 修复添加完护理等级后，药物自动被填写为护理等里
          },0)
        }
      });
    },
    isVerification2(type) {
      let isVer = true;
      if (type) {
        if (!this.drugName.thirdId) {
          this.$Message.success("请选择药品分类");
          return false;
        }
      }
      for (let i = 0; i < this.nursingList.length; i++) {
        isVer = isVer && this.isVerification1(i, this.nursingList[i].hint);
      }
      return isVer;
    },
    isVerificationOperat() {
      let b = true;
      if (this.inputContent.length > 0) {
        if (this.inputList.length > 0) {
          if (this.inputContent.length == this.inputList.length) {
            this.inputList.forEach((t, i) => {
              if (this.inputList[i]) b = b && true;
              else b = b && false;
            });
          } else b = false;
        } else b = false;
      } else b = true;
      if (!b) this.$Message.warning("请输入操作内容");
      return b;
    },
    isVerification1(n, text) {
      if (!this.drugContent[n]) {
        this.$Message.success(text);
        return false;
      }
      return true;
    },
    isVerificationNurs(text) {
      if (!this.nursingText) {
        this.$Message.success(text);
        return false;
      }
      return true;
    },
    setDrugName() {
      var res;
      this.drugInput[0].list.forEach((item) => {
        if (item.id == this.drugContent[0]) res = item.name;
      });
      return res;
    },
    // 添加
    addTreat(type) {
      let treat = null,
        url = null;
      let text = type.includes("药")
        ? "请选择药品分类"
        : type == "护理"
        ? ""
        : "";
      let isVer = false;
      if (type.includes("药")) {
        treat = {
          patient_handle_result_id: this.resultTreatId,
          drug_type: this.drugList,
          // drug_name: this.drugContent[0],
          drug_id: this.drugContent[0],
          drug_use_dose: this.drugContent[2],
          drug_method_id: this.drugContent[1],
          drug_interval_id: this.drugContent[3],
          // drug_use_interval: this.drugContent[3],s
          drug_use_reason: this.drugContent[4],
          drug_name: this.setDrugName(),
        };
        if (!this.change.edit) {
          // treat.drug_first_id = this.drugName.primary_id;
          // treat.drug_second_id = this.drugName.secondary_id;
          // treat.drug_third_id = this.drugName.id;
          treat.drug_first_id = this.drugName.first_id;
          treat.drug_second_id = this.drugName.primary_id;
          treat.drug_third_id = this.drugName.secondary_id;
        } else treat.id = this.change.id;
        // isVer = this.isVerification2(true)
        isVer = true;
        url = this.change.edit ? "train/updateTreatPlan" : "train/addTreatPlan";
      } else if (type == "护理") {
        treat = {
          patient_handle_result_id: this.resultTreatId,
          nursing_grade_id: this.drugContent[0],
          nursing_item_ids: JSON.stringify(this.drugContent[4]),
          nursing_routine: this.drugContent[1],
          operation_ids: JSON.stringify(this.drugContent[5]),
          operation_content: JSON.stringify(this.inputList),
          posture_id: this.drugContent[3],
          meals_ids: JSON.stringify(this.drugContent[2]),
          reason: this.nursingText,
        };
        isVer =
          this.isVerification1(0, "请选择护理等级") &&
          this.isVerificationNurs("请输入应用理由") &&
          this.isVerificationOperat();
        if (this.change.edit) treat.id = this.change.id;
        url = this.change.edit ? "train/updateNursePlan" : "train/addNursePlan";
      } else if (type == "手术") {
        treat = {
          patient_handle_result_id: this.resultTreatId,
          operation_name: this.drugContent[0],
          use_reason: this.drugContent[1],
        };
        isVer = this.isVerification2();
        url = this.change.edit
          ? "train/updateOperationPlan"
          : "train/addOperationPlan";
        if (this.change.edit) treat.id = this.change.id;
      } else if (type == "处置原则") {
        treat = {
          treatment_principle: this.drugContent[0],
          id: this.resultTreatId,
        };
        url = "train/addPrinciple";
        isVer = this.isVerification2();
      } else if (type == "建议") {
        treat = { id: this.resultTreatId, suggestion: this.drugContent[0] };
        isVer = this.isVerification2();
        url = "train/doSuggestion";
      } else if (type == "其他") {
        
        url = this.otherType == 'update' ? 'train/updateOtherPlan' : "train/addOtherPlan";
        treat = {
          id:this.otherUpdateId,
          item_id:this.otherId,
          item_name:this.otherName,
          use_reason:this.otherReason,
          patient_handle_result_id:this.resultTreatId
        }
        let filterArr = this.otherList.filter(item => item.id == this.otherId)
        this.otherName = filterArr[0].other_name
        isVer = true
        // 强制添加
        this.otherType = 'add'
      }
      if (treat && url && isVer) {
        this.add(url, treat, text);
      }
      // console.log(this.$refs.filterSelect)
      // if(this.$refs.filterSelect) this.$refs.filterSelect[0].clearSingleSelect()
      // this.$forceUpdate()
    },
  },
  mounted() {
    $ResultTreatId.$on("ResultTreatId", (id) => {
      this.resultTreatId = id;
    });
    this.nursingList = this.principleInput;
    if (this.SECREEN_HEIGTH)
      this.drugMainLeftStyl = { height: this.SECREEN_HEIGTH - 142 + "px" };
  },
};
</script>

<style scoped lang="less">
@import "./index.less";

/deep/ .ivu-select-input,
/deep/ .ivu-select-input::placeholder {
  font-family: PingFangSC-Regular;
  font-size: 0.32rem;
}

/deep/ .ivu-select-input {
  color: #474c63;
}

/deep/ .ivu-select-input::placeholder {
  color: #9397ad;
}

.modal-content {
  width: 80%;
  display: inline-flex;
  justify-content: center;
}

.modal-Operation {
  width: 80%;
  display: flex;
  flex-direction: column;
}

.modal-content2 {
  width: 3.6rem;
}

.input-content {
  width: 80%;
  padding-left: 2rem;
  margin-bottom: 0.4rem;
}

.nurse-content {
  width: 95%;
}

.nurse-main-right-modal-content {
  margin: 0 0.4rem 0.2rem 0.2rem;
}

/deep/ .ivu-tag .ivu-icon-ios-close {
  transform: none !important;
}

@media screen and (max-width: 28.82rem) {
  .modal-content2 {
    width: 100%;
    max-width: 10rem;
  }

  .drug-main-right {
    padding: 0.6rem;
  }

  .drug-main-left {
    width: 30%;
  }
}
</style>
