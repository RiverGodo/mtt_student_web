<template>
  <div class="theoretical_exercises_wrapper">
    <div class="top_search">
      <div class="back_btn" @click="goBack()">返回</div>
      <div class="search_form">
        <div class="search_form_item">
          <span class="search_form_item_title">难度</span>
          <Select
            v-model="searchForm.degree"
            @on-change="doSearch()"
            style="width: 130px"
          >
            <Option
              v-for="item in degreeList"
              :value="item.value"
              :key="item.value"
              >{{ item.label }}</Option
            >
          </Select>
        </div>
        <div class="search_form_item">
          <span class="search_form_item_title">症状</span>
          <Input
            v-model="searchForm.keyword"
            @input="debounceSearch"
            placeholder="请输入症状关键字"
            style="width: 200px"
          />
        </div>
        <div class="search_form_item">
          <span class="search_form_item_title">科别</span>
          <Select
            v-model="searchForm.dept"
            @on-change="doSearch()"
            style="width: 130px"
          >
            <Option
              v-for="item in departmentList"
              :value="item.value"
              :key="item.value"
              >{{ item.label }}</Option
            >
          </Select>
        </div>
        <div class="search_form_item">
          <span class="search_form_item_title">性别</span>
          <Select
            v-model="searchForm.sex"
            @on-change="doSearch()"
            style="width: 130px"
          >
            <Option
              v-for="item in sexList"
              :value="item.value"
              :key="item.value"
              >{{ item.label }}</Option
            >
          </Select>
        </div>
        <div class="search_form_item">
          <span class="search_form_item_title">年龄</span>
          <Select
            v-model="searchForm.age"
            @on-change="doSearch()"
            style="width: 130px"
          >
            <Option
              v-for="item in ageList"
              :value="item.value"
              :key="item.value"
              >{{ item.label }}</Option
            >
          </Select>
        </div>
        <div class="search_form_item">
          <div class="reset_btn" @click="resetSearch">重置</div>
        </div>
      </div>
    </div>
    <div class="case_board">
      <div class="container">
        <case-item
          v-for="item in theoryList"
          :key="item.id"
          :casedata="item"
          :width="`calc(${100 / perlineItemNum}% - 13px)`"
        ></case-item>
        <div
          :style="{
            width: `calc(${100 / perlineItemNum}% - 13px)`,
            height: '140px',
            marginLeft: '13px',
            marginTop: '13px',
          }"
          v-for="i in fillBlockNum"
          :key="'fillBlockNum'+i"
        ></div>
      </div>
      <div>
        <Page
          class="case-main-pages"
          :current="searchForm.page_num"
          @on-change="getCurrentPageData"
          :page-size="searchForm.page_size"
          :total="totals"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { getData } from "../../../api/data";
import { postData } from "../../../api/postData";
import caseItem from "./components/case";

const DEFAULT_DEPARTMENT = "所有科室";
const DEFAULT_SEX = "不限";
const DEFAULT_AGE = "不限";
const AGE_ARR = [
  {
    start_age: 0,
    end_age: 999,
  },
  {
    start_age: 0,
    end_age: 5,
  },
  {
    start_age: 6,
    end_age: 15,
  },
  {
    start_age: 16,
    end_age: 25,
  },
  {
    start_age: 25,
    end_age: 50,
  },
  {
    start_age: 50,
    end_age: 999,
  },
];
const DEFAULT_SEARCHFORM = {
  dept: "", //科室
  degree: 0,
  sex: "",
  age: 0,
  keyword: "",
  page_num: 1,
  page_size: 20,
};
import { mapState } from "vuex";
export default {
  name: "theoreticalExercises",
  data() {
    return {
      searchForm: JSON.parse(JSON.stringify(DEFAULT_SEARCHFORM)),
      totals: 200,
      perlineItemNum: 0,
      fillBlockNum: 0, // 补充位置
      theoryList: [],
      degreeList: [
        {
          value: 0,
          label: "不限",
        },
        {
          value: 1,
          label: "简单",
        },
        {
          value: 2,
          label: "中等",
        },
        {
          value: 3,
          label: "困难",
        },
      ],
      sexList: [
        {
          value: "",
          label: DEFAULT_SEX,
        },
        {
          value: 1,
          label: "男",
        },
        {
          value: 2,
          label: "女",
        },
      ],
      ageList: [
        {
          value: 0,
          label: DEFAULT_AGE,
        },
        {
          value: 1,
          label: "0-5岁",
        },
        {
          value: 2,
          label: "6-15岁",
        },
        {
          value: 3,
          label: "16-25岁",
        },
        {
          value: 4,
          label: "25-50岁",
        },
        {
          value: 5,
          label: "50岁以上",
        },
      ],
      departmentList: [],
      inputTimer: null, // 限制请求
    };
  },
  computed: {
    ...mapState(["SECREEN_WIDTH"]),
  },
  components: {
    caseItem,
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.getTheoryList();
      this.getDepartmentList();
    },
    //清除值为空的项
    changPostData(params){
      let realJson = {}
      Object.keys(params).forEach(function(key){
        if (params[key]) {
          realJson[key] = params[key]
        }
      })
      return realJson
    },
    // 获取病例列表
    getTheoryList() {
      let params = JSON.parse(JSON.stringify(this.searchForm));
      params.ages = [AGE_ARR[params.age]];
      params.sex  = params.sex  == "" ? null :  params.sex
      postData("v1/theory/getList", this.changPostData(params)).then((res) => {
        if (res.res_code === 1) {
          this.theoryList = res.data.list;
          this.totals = res.data.count || 0;
          this.setLayout(this.SECREEN_WIDTH)
        }
      });
    },
    // 获取科室
    getDepartmentList() {
      postData("v1/theory/getTheoryDeptList", {}).then((res) => {
        if (res.res_code === 1) {
          let departmentArr = [];
          res.data.forEach((item) => {
            departmentArr.push({
              value: item,
              label: item,
            });
          });
          this.departmentList = [
            { value: "", label: DEFAULT_DEPARTMENT },
          ].concat(departmentArr);
        }
      });
    },
    // 执行搜索
    doSearch() {
      this.getTheoryList();
    },
    // 输入 0.5s 后，在调用接口
    debounceSearch() {
      if (this.inputTimer) clearTimeout(this.inputTimer);
      this.inputTimer = setTimeout(() => {
        this.doSearch();
      }, 500);
    },
    // reset
    resetSearch() {
      this.searchForm = {
        dept: "", //科室
        degree: 0,
        sex: "",
        age: 0,
        keyword: "",
        page_num: 1,
        page_size: 20,
      };
      // console.log(DEFAULT_SEARCHFORM);
      this.doSearch();
    },
    getCurrentPageData(page) {
      console.log(page);
    },
    setLayout(newVal) {
      let num = newVal > 1200 ? Math.floor(newVal / 286) : 4;
      this.perlineItemNum = num;
      this.fillBlockNum = num - (this.totals % num);
    },
    goBack(){
      this.$router.push({
        name:"home"
      })
    }
  },
  watch: {
    SECREEN_WIDTH: {
      handler(newVal, oldVal) {
        this.setLayout(newVal)
      },
      immediate: true,
    },
  },
};
</script>

<style lang="less" scoped>
.theoretical_exercises_wrapper {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 100%;
  // min-width: 1366px;
  .top_search {
    display: flex;
    align-items: center;
    height: 60px;
    background: #fff;
    vertical-align: middle;
    .back_btn {
      width: 60px;
      height: 30px;
      line-height: 30px;
      text-align: center;
      color: #fff;
      font-size: 14px;
      background: #4098ff;
      border-radius: 0 82px 82px 0;
      cursor: pointer;
    }
    /deep/ .ivu-select-selection {
      line-height: 30px;
    }
    .search_form {
      display: flex;
      padding-left: 30px;
      .search_form_item {
        .search_form_item_title {
          font-size: 14px;
          color: #333333;
          margin-right: 5px;
        }
        .reset_btn {
          font-size: 14px;
          color: #333333;
          width: 60px;
          height: 30px;
          line-height: 30px;
          border: 1px solid #333333;
          text-align: center;
          border-radius: 2px;
          cursor: pointer;
        }
        .reset_btn:hover {
          background: #eee;
        }
      }
      .search_form_item:not(:first-child) {
        margin-left: 20px;
      }
    }
  }
  .case_board {
    flex: 1;

    background: #eee;
    .container {
      display: flex;
      align-content: flex-start;
      flex-wrap: wrap;
      flex-direction: row;
      flex-shrink: 0;
      justify-content: space-around;
      min-height: calc(100vh - 190px);
    }
  }
}
</style>