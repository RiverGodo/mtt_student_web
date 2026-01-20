<template>
  <div class="end">
    <img src="../../../../static/img/end-exam.png" alt="结束" />
    <div class="end-content">
      <h1 class="title">{{title}}结束</h1>
      <p class="time" v-if="time">{{title}}用时{{time}}
        <!-- ，{{dates}}后可查询成绩 -->
      </p>
       <p class="time" v-else>{{title}}用时不到一分钟</p>
      <div style="display: flex">
        <Button @click="goBack" class="btn" type="primary">{{btnTit}}</Button>
        <Button @click="checkAnswer" class="btn" style="margin-left: 1.5rem;" type="error" ghost>查看答案</Button>
      </div>
    </div>
  </div>
</template>
<script>

  import {postData} from '../../../api/postData'
export default {
  data () {
    return {
      time: '',
      dates: '3月1日',
      title: '',
      activeItem: 0,
      url: ""
    }
  },
  computed:{
    btnTit(){
      // return this.title == '考试' ? '返回考试的病例页' : this.title == '作业' ? '返回作业的病例页' : '返回首页'
      return '返回首页'
    }
  },
  methods: {
    goBack(){
      // if(this.title == '考试'||this.title == '作业') {
      //   let path = this.title == '考试' ? 'exam-case' : 'task-case'
      //   let id = JSON.parse(localStorage.getItem('CASEITEM')).id
      //   this.$router.replace({ path, query: { id }})
      // }
      // else
      this.$router.push({path: '/home'})
    },
    checkAnswer() {
      postData(this.url, {case_diagnosis_id: +localStorage.getItem('CASEDIAGOSIS'), page_num: 1, page_size: 1}).then(res => {
        let t = res.data[0]
        let id = JSON.parse(localStorage.getItem('USERINFO')).user_id
        let d = this.activeItem == 0 ? { case_id: t.case_id, id: t.id, do_state: 1 } : this.activeItem == 1 ? {room_id: t.room_id, id} : {homework_id: t.homework_id, id}
        this.$router.replace({ query: {exam_state: 2, score_state: t.score_state, id: t.id, ...d, type: this.activeItem + 1, state: 1, score: t.score, back: 'personal-center'}, name: "view-reports"})
      })
    },
    setDate(d){
      this.url = d === 'end-exercise' ?  'exercise/getExerciseRecords' : d === 'end-exam' ? 'exam/getExamRecords' : 'homework/getHomeworkRecords'
      this.title = d === 'end-exercise' ?  '练习' : d === 'end-exam' ? '考试' : '作业'
      this.activeItem= d === 'end-exercise' ?  0 : d === 'end-exam' ? 1 : 2
      let t = localStorage.getItem('ENDTIME')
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
    console.log(localStorage.getItem('ENDTIME'),'rtdykju');
    this.setDate(this.$route.name)
  }
}
</script>
<style scoped lang="less">
@import './index.less';
</style>
