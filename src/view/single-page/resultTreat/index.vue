<template>
  <div class="result-treat">
    <think-row type="3">
      <div slot="left">
        <type-inquiry
          slot="left"
          @type-category="typeCategory"
          @type-problem="problemVal"
          @reset-body-params="resetBodyParams"
          :editNurse="editNurse"
          :attributes="attributesAll"
          typeUrl="train/getTreatment"
          title="治疗项目"
          @type-form="typeForm"
        />
      </div>
      <div slot="main" style="height: calc(100% - 0.4rem);">
        <result-treat-main
        ref="resultTreatMainRef"
          :change="change"
          :modelList="modelList"
          :income="income"
          @change-nurse-list="changeNurseList"
        ></result-treat-main>
      </div>
      <div slot="right">
        <result-treat-right @edit="edit" :changeNurse="changeNurse" :drugContent="drugContent" />
      </div>
    </think-row>
  </div>
</template>
<script>
import typeInquiry from "_c/TypeInquiry/index.vue";
import ThinkRow from "_c/ThinkingRow/index.vue";
import resultTreatMain from "./resultTreatMain/index";
import resultTreatRight from "./resultTreatRight/index";

export default {
  name: "index",
  components: { ThinkRow, typeInquiry, resultTreatMain, resultTreatRight },
  data() {
    return {
      attributesAll: { title: "name", query: "parent_id", child: "name" },
      types: "3",
      arrow: false,
      opinion: false,
      change: { name: "处置原则" },
      drugContent: [],
      changeNurse: false,
      modelList: {},
      editNurse: false,
      income: true,
    };
  },
  methods: {
    changeNurseList(changeNurse) {
      this.changeNurse = changeNurse;
    },
    applicationDrug(a) {
      const arr = a.slice(0);
      this.drugContent = arr;
    },
    problemVal(val) {
      this.$nextTick(() => {
        this.$config.setCheckmarkIcon("clear", ".radios-box-items");
      });
      this.modelList = val;
      
      if (this.change.name.includes("药")) this.change.boxRadio = true;
    },
    resetBodyParams(val){
      this.$refs.resultTreatMainRef.reset(val)
      this.edit(false)
    },
    typeForm(val) {
      this.income = !this.income;
    },
    typeCategory(val) {
      this.change = val;
      this.editNurse = false;
      if(val.name == '西药' || '中药'){
        this.$refs.resultTreatMainRef.radiosClick(val)
      }
      if(val.name == '其他'){
        this.$refs.resultTreatMainRef.getOther('add')
      }
    },
    edit(val) {
      if (val) {
        
        this.editNurse = true;
        let name = val.nursing_grade
          ? "护理"
          : val.operation_name
          ? "手术"
          : val.treatment_principle
          ? "处置原则"
          : val.suggestion
          ? "建议"
          : val.other_name
          ? "其他"
          : val.drug_type;
        this.change = val;
        
        this.change.name = name;
        this.change.edit = true;
        console.log("编辑")
      } else {
        this.change = { name: this.change.name, id: this.change.id };
      }
    },
  },
};
</script>

<style scoped>
</style>
