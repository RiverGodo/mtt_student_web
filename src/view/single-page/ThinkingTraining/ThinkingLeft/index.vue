<template>
    <div class="case-thinking-left" ref="caseThinkingLeft">
        <!-- <h2 class="case-title-h2">{{caseTitle}}</h2> -->
        <div class="back" @click="goBack">返回</div>
        <!-- <div class="case-list" v-for="it in caseList" :class="it.checked?'case-list-checked-true':''"  @click="setCaseList(it.case,it)" :key="it.case">
            <span class="case-circular"
                  :class="'case-circular-bg'+it.case"></span>
            <span class="case-span">{{it.name}}</span>
            <Icon :size="24" color="#5399f7" class="case-icon" type="md-checkmark" v-if="it.checked" />
        </div> -->
        <div class="select-block">
          <h2 class="case-title">难度</h2>
          <Select class="case-select"
          @on-change="setCaseList"
          v-model="caseHard">
            <Option v-for="item in caseList" :value="item.case" :key="item.id">
              <div class="hard-single">
                <span class="case-circular" :class="'case-circular-bg'+item.case"></span>{{item.name}}
              </div>
            </Option>
          </Select>
        </div>
        <div class="select-block">
          <h2 class="case-title">症状</h2>
          <!-- <Input prefix="ios-search" @on-change="caseSearchs(caseSearch)" clearable class="case-search" v-model="caseSearch"
               placeholder="请输入症状关键字"/> -->
          <Select
              class="case-search"
                v-model="caseSearch"
                multiple
                clearable
                filterable
                remote
                placeholder="请输入症状关键字"
                @on-change="caseSearchs(caseSearch)"
                :remote-method="caseSearchFilter"
                :loading="loadingSearch">
                <Option v-for="(option, index) in caseSearchList" :value="option.symptom" :key="index">{{option.symptom}}</Option>
            </Select>
        </div>
       <div class="select-block">
         <h2 class="case-title">科别</h2>
          <Select class="case-select" v-model="caseSelect" @on-change="caseSelectChange(caseSelect)">
              <Option v-for="(item,k) in categoryData" :value="item.patient_division ?item.patient_division:'' " :key="k">{{ item.patient_division }}</Option>
          </Select>
       </div>
        
        <!-- <h2 class="case-title">症状</h2>
        <Input prefix="ios-search" @on-change="caseSearchs(caseSearch)" clearable class="case-search" v-model="caseSearch"
               placeholder="请输入症状关键字"/> -->
        <div class="select-block">
            <h2 class="case-title">性别</h2>
            <Select class="case-select" v-model="casesex" @on-change="setSexList">
                <Option v-for="(item,k) in sexData" :value="item.case" :key="k">{{ item.name }}</Option>
            </Select>
        </div>
        
        <!-- <div v-for="(itx,index) in sexData" :key="`${index}+1`" @click="setSexList(itx.case)" class="case-list"
             :class="itx.checked?'case-list-checked-true':''">
            <span class="case-circular" v-if="itx.case==0" :class="itx.case==0?'case-circular-sex1':''"></span>
            <img v-else-if="itx.case===1" class="case-md-male" :src="male"/>
            <img v-else-if="itx.case===2" class="case-md-female" :src="female"/>
            <span class="case-span">{{itx.name}}</span>
            <Icon :size="24" color="#5399f7" class="case-icon" type="md-checkmark" v-if="itx.checked" />
        </div> -->
        <div class="select-block">
          <h2 class="case-title">年龄</h2>
          <Select class="case-select" v-model="caseagelist" multiple filterable @on-change="changeAge">
              <Option v-for="(item,k) in caseAge" :value="item.name" :key="k">{{ item.name }}
                <span v-show="k != 0">岁</span>
              </Option>
          </Select>
        </div>
        
        <Button @click="handleReset()" style="margin-left: 20px;margin-right: 48px;" type="primary" ghost>
          重置
        </Button>
        <!-- <CheckboxGroup class="case-age"  v-if="singleAgesShow" v-model="singleAge">
            <div class="case-age-item case-checkmark" v-for="(it,index) in caseAge" :key="index">
                <Checkbox class="case-age-Checkbox case-Checkbox" :class="isShow(it) ? 'active-checkbox' : ''" @click.prevent.native="changeAge(it, index)" :value="it.name"  :label='setAgeName(it)'></Checkbox>
                <Icon :size="24" color="#5399f7" v-show="isShow(it)" class="age-icon" type="md-checkmark" />
            </div>
        </CheckboxGroup> -->
    </div>
</template>
<script>
  import types from '@/types'
  import male from '_static/Icon/male.png'
  import female from '_static/Icon/female.png'
  // import { getData } from '@/api/data'
  import {postData} from "@/api/postData";

  export default {
    props: {
      caseData: {
        ...types.PropsObject()
      },
      categoryData: {
        ...types.PropsArray()
      }
    },
    data() {
      return {
        sexData: [{case: 0, name: '不限', checked: true}, {case: 1, name: '男', checked: false}, {
          case: 2,
          name: '女',
          checked: false
        }],
        caseAge: [{name:'不限', checked: true}, {name:'0-5', checked: false}, {name:'6-15', checked: false},{name:'16-25', checked: false}, {name:'26-50', checked: false},{name:'50', checked: false}],
        caseTitle: (this.caseData && this.caseData.title) || '',
        caseList: (this.caseData && this.caseData.list) || [ {case: 1, name: '不限', checked: true} ],
        caseSearch: '',
        caseSelect: '',
        casesex:'',
        caseagelist:[],
        caseHard:'',
        singleAge: ['不限'],
        caseThinkingHeight: {},
        female,
        male,
        pageNum: 1,
        patientGender: '',
        ages: [],
        loadingSearch: false,
        singleAgesShow: true,
        caseSearchList: []
      }
    },
    watch: {
      categoryData(newVal) {
        this.categoryData = newVal
        this.caseSelect = newVal[0] && newVal[0].cate
      }
    },
    beforeDestroy(){
      this.$refs.caseThinkingLeft = null;
      this.setCaseAndSex = null;
      this.caseSelectChange = null;
    },
    methods: {
      caseSearchs(val) {
        this.$store.commit("caseSearch", JSON.stringify(val))
      },
      goBack(){
         this.$router.push({path:'/home'})
      },
      setAgeName(it){
        return it.name=='不限' ? it.name : it.name==='50' ? '50岁以上' : it.name+'岁'
      },
      caseSearchFilter(val){
        let d = { keyword: val }
        this.loadingSearch = true
        postData('/v1/exercise/getSymptomList',d).then((res) => {
          if (res) {
            this.caseSearchList = []
            res.data.forEach(element => {
              this.caseSearchList.push({
                symptom:element
              })
            });
            this.loadingSearch = false
          }
        })
      },
      isShow(it){
        return it.checked
      },
      checkmarks(i){
        this.$nextTick(() => {
          let d = document.querySelectorAll('.case-checkmark')[i]
          let first = d.firstChild.firstChild;
          if(first.classList.contains('ivu-checkbox-checked')) first.classList.remove('ivu-checkbox-checked')
          this.$config.setCheckmarkIcon(i,'.case-checkmark')
        })
      },
      changeAge(it){
        // console.log(this.caseagelist);
        // this.singleAgesShow = false
        // this.$nextTick(() => {
        //   it.checked = !it.checked
        //   this.caseAge.splice(i,1,it)
        //   this.isShow(it)
        //   this.singleAgesShow = true
        //   let d = []
        //   let hasCheckOne = false
        //   // 点的不限
        //   if(it.name == '不限'){
        //     if(it.checked){
        //       this.caseAge.forEach((t) => {
        //         if(t.name !== '不限'){
        //           t.checked = false
        //         }
        //       })
        //     }
        //   }
        //   // 点的其他
        //   else{
        //     this.caseAge.forEach((t) => {
        //       if(t.checked) {
        //         if(t.name !== '不限'){
        //           hasCheckOne = true
        //         }
        //         d.push(t.name)
        //       }
        //     })
        //   }
          
        //   if(!hasCheckOne){
        //     this.caseAge.splice(0,1,{checked:true,name:'不限'})
        //     d.unshift('不限')
        //   }else{
        //     this.caseAge.splice(0,1,{checked:false,name:'不限'})
        //   }
        //   console.log(d);
          this.$store.commit("AGE", this.caseagelist)
        // })
      },
      // 筛选科别
      caseSelectChange(val) {
        console.log(val);
        this.$emit('category-screening', val)
      },
      // 筛选性别/症状难易度 itcase - it.case/it.cate type==1/筛选性别
      setCaseAndSex(itcase, lists, type) {
        let list = [];
        this.$config.copy(lists, list);
        list.map((it, i) => {
          // it.checked == true 为选中
          if (it.checked) it.checked = false
          if (it.case === itcase) {
            it.checked = true
            if (type) this.$store.commit('think_sex', it)
          }
        })
        return list
      },
      setSexList(itcase) {
        this.sexData = this.setCaseAndSex(itcase, this.sexData, 1);
      },
      //筛选 症状难易度
      setCaseList(value) {
        let it = {
          case:value
        }
        this.$emit('case-screening', it)
        // this.caseList = this.setCaseAndSex(itcase, this.caseList)
      },
      handleReset() {
        this.caseHard = ''
        this.caseSearch = ''
        this.caseSelect = ''
        this.casesex = ''
        this.caseagelist = []
        setTimeout(() => {
          this.setCaseList(0)
          this.caseSearchs()
          this.caseSelectChange(null)
          this.changeAge()
          this.setSexList(0)
        }, 1000);
      }
    },
    mounted() {
      let data = this.sexData && this.sexData[0];
      this.$store.commit('think_sex', data)
    }
  }
</script>
<style scoped lang="less">
@import "./index.css";
/deep/ .ivu-input{
  font-size:0.32rem
}
/deep/ .ivu-input-icon-clear{
  padding-top: 0.1rem;
}
/deep/.ivu-select-multiple .ivu-select-input{
  // height: 0.84rem;
  // line-height: 0.8rem;
  // font-size: 0.32rem;
}
/deep/ .case-Checkbox{
  .ivu-checkbox-checked .ivu-checkbox-inner{
    border-color: #9397AD;
  }
}
/deep/ .active-checkbox{
  .ivu-checkbox .ivu-checkbox-inner{
    border-color: #4098FF;
  }
}
/deep/ .ivu-tag .ivu-icon-ios-close{
  transform: none !important
}
/deep/ .case-select{
  width: 130px;
  height: 30px;
  .ivu-select-dropdown{
    width: 130px;
  }
}
/deep/ .case-search{
  width: 200px;
  height: 30px;
}
/deep/ .ivu-select-multiple .ivu-tag{
  height: auto;
  display: flex;
  align-items: center;
}
.back{
    width: 60px;
    height: 30px;
    // position: absolute;
    // top: 0.2rem;
    text-align: center;
    font-family: PingFangSC-Regular;
    font-size: 0.32rem;
    color: #FFFFFF;
    cursor: pointer;
    // left: 0;
    background: #4098FF;
    border-radius: 0 1.64rem 1.64rem 0;
    // line-height: 0.76rem;
    line-height: 30px;
    color: #fff;
}
.hard-single{
  display: flex;
  align-items: center;
  span{
    width: 8px;
    height: 8px;
    margin-right: 10px;
  }
}
.select-block{
  display: flex;
  align-items: center;
  margin-left: 20px;
  .case-title{
    margin-right: 5px;
    font-family: PingFangSC-Regular;
    font-size: 14px;
    color: #333333;
    letter-spacing: 0;
  }
}
</style>

