<template>
    <div :style="examStyl" class="exam-content">
        <div class="exam-topic">
            <div class="exam-topic-title">客观题</div>
            <div class="exam-topic-content">
                <div class="exam-topic-content-box" v-for="(it,index) in examList" :key="index">
                    <div class="topic-content-box-title">
                        <span>{{index + 1}}. {{it.question}}</span>
                        <span>(</span>
                        <p class="chence" 
                        v-text="multipleSelection(it)"></p>
                        <span>) </span>
                        <span v-text="selections[it.multiple_selection]"></span>
                    </div>
                    <!-- <div v-if="it.multiple_selection" class="topic-content-box-text">
                         <CheckboxGroup class="topic-content-checkbox-group"  v-model="it.socialx" @on-change="checkboxs(it)">
                              <Checkbox v-for="(t,index) in it.option" :key="index" class="topic-content-checkbox-item" :label="t.option_id">
                                <span> <span v-text="abcde[index]"></span>：<span>{{t.option_name}}</span></span>
                              </Checkbox>
                          </CheckboxGroup>
                    </div>
                    <div v-else class="topic-content-box-text"> -->
                          <RadioGroup class="topic-content-checkbox-group" v-model="it.socialx" @on-change="radios(it)">
                              <div v-for="(t,i) in it.option" :key="i" class="mock-exam-radio" :class="'mock-exam-radio'+index" @click.passive="checkmarks(i,index)">
                                <Radio :label="t.option_id">
                                   <span v-text="abcde[i]"></span><span>：{{t.option_name}}</span>
                                </Radio>
                                <Icon :size="24" color="#5399f7" class="check-mark-icon checkmark-hide" type="md-checkmark" />
                              </div>
                          </RadioGroup>
                    <!-- </div> -->
                </div>
            </div>
        </div>
        <!-- 结束练习 -->
         <IsEnd :show="modalShow" :title="endTitle" @close="closeModal"/>
    </div>
</template>
<script>
  import './index.css'
  import { getData } from '@/api/data'
  import {postData} from '@/api/postData'
  import $mockexam from '@/NewVue'
  import { mapState } from 'vuex'
  import IsEnd from '_c/is-end/index'
  export default { 
    components: { IsEnd },
    data() {
      return {
        examList: [],
        examData: [],
        abcde: ['A','B','C','D','E','F','G','H','I','J'],
        selections:{0:'单选',1:'多选'},
        modalShow:false,
        examStyl: {},
        endTitle: ''
      }
    },
    computed: {
    ...mapState(['SECREEN_WIDTH'])
    },
    watch:{
      SECREEN_WIDTH(_new){
       this.examStyl = {'width': _new + 'px'}
      },
    },
    beforeDestroy(){
      this.getExam = null;
      this.setData1 = null;
      this.setData2 = null;
      // this.completesTrain = null;
      this.checkboxs = null;
    },
    methods: {
      multipleSelection(it){
        return it.multiple_selection ? it.chence.join(',') : it.chence
      },
      checkmarks(i,index){
          this.$nextTick(() => {
              this.$config.setCheckmarkIcon(i,'.mock-exam-radio'+index,'radio')
          })
      },
      closeModal(val){
        this.modalShow = val;
      },
      //处理答题结果
      //判断socialx
      completesTrain(bool){
       let arr = [],error = '';
       this.examList.map((it) => {
         if(it.multiple_selection){
           if(it.socialx.join(',')) arr.push({case_objectivetest_id:it.question_id,option_choose_id:it.socialx.sort((a,b)=>a-b).join(',')})
           else error += 'error'
         }else{
            if(it.socialx) arr.push({case_objectivetest_id:it.question_id,option_choose_id:it.socialx+''})
            else error += 'error'
         }
       })
       if(error) this.$Message.warning('请继续做题');
       else{
         postData('train/saveObjectivetest',{objective_array:arr}).then((res) => {
           if(res.res_code) {
            //  this.$Message.success(res.msg);
             this.modalShow = true;
             let r = this.$route.path.split("/");
             this.endTitle = r[1] == "exam" ? '考试' : r[1] == "task" ? '作业' : '练习';
           }
         })
       }
      },
      setChence(index){
        return index == 0 ? 'A' : index == 1 ? 'B':index == 2 ? 'C' : index == 3 ? 'D' : index == 4 ? 'E' : 'F'
      },
      // 处理单选
      radios(it){
         let social = it.socialx;
         it.option.map((d,k) => {
           if(d.option_id == social) it.chence = this.setChence(k)
         });
      },
      // 处理多选
      checkboxs(it){
         let social = it.socialx;
         it.chence = [];
         if(social.length>0){
           it.option.map((d,k) => {
           social.map((t) => {
            if(d.option_id == t) it.chence.push(this.setChence(k))
           })
         });
         }
      },
      // chence 存每一道题选择的结果
      //multiple_selection==1 多选 multiple_selection==0 单选
      // socialx 存每一道题选中 option_id
      setData12(ar) {
        let list = this.examData;
        let d = [], _data = {};
        ar.map((t) => {
        let op = {},arr = [];
         list.map((it) => {
              if(it.question_id == t){
                op = { option_id:it.option_id, option_name:it.option_name};
                arr = [...arr,op]
                _data = {
                  question_id:t,
                  question:it.question,
                  multiple_selection:it.multiple_selection,
                  chence:it.multiple_selection?[]:'',
                  socialx:it.multiple_selection?[]:'',
                  option:arr
                }
            }
          })
          d.push(_data)
        })
        this.examList = d
      },
      //处理数据
      setData1() {
        let list = this.examData;
        let arr = [];
        if (list && list.length > 0) {
          list.map((it) => {
            arr.push(it.question_id);
            let ar = [...new Set(arr)];
            if (ar && ar.length > 0) this.setData12(ar)
          })
        }
      },
      // 获取客观题
      getExam() {
        getData('train/getObjectivetest').then(res => {
          if (res) {
            this.examData = res.data
            this.setData1()
          }
        })
      }
    },
    mounted() {
      $mockexam.$on('exams' ,() => { this.completesTrain(true) })
      if(this.SECREEN_WIDTH) this.examStyl = {'width':this.SECREEN_WIDTH + 'px'}
      this.getExam()
    }
  }
</script>
<style scoped>
    /deep/ .ivu-checkbox > .ivu-checkbox-inner {
        width: 0.44rem;
        height: 0.44rem;
        background-color: #fff;
        border: 0.02rem solid #9397AD;
        border-radius: 0.08rem;
    }
    /deep/ .ivu-checkbox-checked .ivu-checkbox-inner {
        background-image: url('../../../../static/Icon/16-16.png');
        background-repeat: no-repeat;
        background-size: 100% 100%;
        border-color: #4098FF !important;
    }
    /deep/ .ivu-checkbox + span {
        margin-top: -0.5rem;
        margin-left: 0.6rem;
        display: block;
        min-width: 1.2rem;
    }
    /deep/ .ivu-radio-inner {
        border-radius: unset;
        width: 0.44rem;
        height: 0.44rem;
        border-radius: 0.08rem;
        border: 0.02rem solid #9397AD;
    }
    /deep/ .ivu-radio-wrapper {
        font-size: 0.32rem;
        margin-right: 0.6rem;
    }
    /deep/ .ivu-radio .ivu-radio-inner {
        background-position: 0.03rem 0.03rem;
    }
    /deep/ .ivu-radio-checked .ivu-radio-inner {
        border-color: #5298f7;
    }
    /deep/ .ivu-radio-inner::after {
        display: none;
    }
    .topic-content-checkbox-group{
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      flex-direction: column;
    }
    .mock-exam-radio{
      position: relative;
      margin-bottom: 0.2rem;
    }
</style>
