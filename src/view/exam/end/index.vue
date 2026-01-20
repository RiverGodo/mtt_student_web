<template>
  <div class="end-view">
    <div class="end-img"></div>
    <div class="end">
      <img style="opacity:0.5;" src="../../../assets/end/u35226.png" alt="结束" />
      <div class="end-content">
        <h1 class="title">{{title}}结束</h1>
        <p class="time" v-if="time">
          <img style="width: 0.5rem;height: 0.5rem;margin-right: 0.2rem" src="../../../assets/end/u35224.png" />
          用时{{time}}
          <!-- ，{{dates}}后可查询成绩 -->
        </p>
        <p class="time" v-else>{{title}}用时不到一分钟</p>
        <p class="scores">您的得分为：{{exerciseScore}}</p>
        <div style="display: flex; margin-top: 1.4rem;">
          <Button @click="goBack" class="btn back-btn"  type="text">
            <span style="text-decoration: underline;">{{btnTit}}</span>
          </Button>
          <Button @click="checkAnswer" class="btn" style="margin-left: 1.5rem;" type="error">
            <img style="width: 0.36rem;  position: relative;top: 0.05rem;" src="../../../assets/end/u35216.png"/>
            查看答案
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import {postData} from '../../../api/postData'
export default {
  data () {
    return {
      exerciseScore: 0,
      time: '',
      dates: '3月1日',
      title: '',
      activeItem: 0,
      url: ""
    }
  },
  computed:{
    btnTit(){
      return this.title == '考试' ? '返回考试' : this.title == '作业' ? '返回作业' : '返回练习'
    }
  },
  methods: {
    getScore(name){
      this.exerciseScore = +localStorage.getItem('EXERCIENDSESCORE')
      // 暂时处理为 如果 返回值小于0，置为 0
      this.exerciseScore = this.exerciseScore < 0 ? 0 : this.exerciseScore
    },
    goBack(){
      let url = this.title == '考试' ? 'exam-status' : this.title == '作业' ? 'task-status' : 'thinkingtraining'
      this.$router.push({name: url})
      // if(this.title == '考试'||this.title == '作业') {
      //   let path = this.title == '考试' ? 'exam-case' : 'task-case'
      //   let id = JSON.parse(localStorage.getItem('CASEITEM')).id
      //   this.$router.replace({ path, query: { id }})
      // }
    },
    checkAnswer() {
      postData(this.url, {case_diagnosis_id: +localStorage.getItem('CASEDIAGOSIS'), page_num: 1, page_size: 9999}).then(res => {
        let t = res.data.list[0]
        let id = JSON.parse(localStorage.getItem('USERINFO')).user_id
        let d = this.activeItem == 0 ? { case_id: t.case_id, id: localStorage.getItem("CASEDIAID"), do_state: 1 } : this.activeItem == 1 ? {room_id: t.room_id, id} : {homework_id: t.homework_id, id}
        // console.log(d,localStorage.getItem("CASEDIAID"));
        this.$router.replace({ query: {exam_state: 2, score_state: t.score_state, id: localStorage.getItem("CASEDIAID"), ...d, type: this.activeItem + 1, state: 1, score: t.score, back: 'personal-center'}, name: "view-reports"})
      })
    },
    setDate(d){
      this.url = d === 'end-exercise' ?  '/v1/user/getUserExerciseList' : d === 'end-exam' ? 'exam/getExamRecords' : 'homework/getHomeworkRecords'
      this.title = d === 'end-exercise' ?  '练习' : d === 'end-exam' ? '考试' : '作业'
      this.activeItem= d === 'end-exercise' ?  0 : d === 'end-exam' ? 1 : 2
      let t = localStorage.getItem('ENDTIME')
      this.getScore(d)
      if(t&&t!='null') this.time = d === 'end-exercise' ? t : t
      else this.time = ''
    }
  },
  watch:{
    $route(_new){
      this.setDate(_new.name)
    }
  },
  mounted () {
    this.setDate(this.$route.name)
  }
}
</script>

<style lang="less" scoped>
.end-view{
  width: 100%;
  height: 100%;
  position: relative;
}
.scores{
  color: rgb(255, 0, 0);
  font-size: 0.46rem;
  font-family: PingFangSC-Medium;
  margin-top: 1rem;
}
.end-img{
  .end-view;
  background: url('../../../assets/end/u35209.jpg') no-repeat;
  background-size: 100% 100%;
  opacity: 0.3;
}
.text{
    color: #474C63;
}
.end{
    z-index: 100;
    .end-view;
    position: absolute;
    top: 0;
    display: flex;
    align-items: center;
    padding-left: 21.2%;
    .end-content{
        margin-left: 1.22rem;
        display: flex;
        flex-direction: column;
        align-items: center;
        .title{
            font-family: PingFangSC-Regular;
            font-weight: 400;
            font-size: 1.44rem;
            color: #000 !important;
            .text
        }
        .time{
            .text;
            margin-top: 0.3rem;
            font-size: 0.36rem;
            font-family: PingFangSC-Regular;
            text-align: center;
            display: flex;
            align-items: center;
        }
        .back-btn{
          color: #4098FF;
        }
        .btn{
            height: 0.9rem;
            font-family: PingFangSC-Regular;
            font-size: 0.36rem;
            text-align: center;
        }
    }
}
</style>