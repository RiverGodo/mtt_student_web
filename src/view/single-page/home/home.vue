<template>
    <div class="home-content" ref='home'>
        <div class="home-title">
            <div class="title-c">
                <div class="title-c-wel">欢迎进入九划临床思维训练</div>
                <div class="title-c-student">学生版</div>
            </div>
            <div class="title-e">JiuHua Clinical Decision Making System <Divider /> Student version</div>
        </div>
        <div class="main-train">
            <div v-for="(it,index) in list" :class="index===3?'main-box-right':''" :key="index" class="main-box">
                <div class="main-per">
                    <div class="main-per-title">{{it.title}}</div>
                    <div class="main-per-detail">{{it.detail}}</div>
                    <img class="main-per-img" :src="it.img" alt="">
                    <Button class="main-per-btn" @click="enter(it.url,it.type)" >进入</Button>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import './index.css'
import icon1 from '_static/Icon/02-1.jpg'
import icon2 from '_static/Icon/02-2.png'
import icon3 from '_static/Icon/02-3.png'
import icon4 from '_static/Icon/02-4.png'
export default {
  name: 'about',
  data () {
    return {
      list: [
          {
              title:'场景练习',
              detail:'应用症状训练临床思维能力',
              img:icon2,
              url:'thinking-training',
              type:0
          },
          {
              title:'理论练习',
              detail:'应用症状训练临床思维能力',
              img:icon4,
              url:'theoretical-exercises',
              type:0
          },
          {
              title:'作业',
              detail:'应用症状训练临床思维能力',
              img:icon1,
              url:'task-status',
              type:1
          },
          {
              title:'考试',
              detail:'完成指定临床思维能力测试',
              img:icon3,
              url:'exam-status',
              type:2
          }
      ],
      listKey: ['title', 'detail', 'img', 'url'],
      // 作业 与练习一致 'task-training'
      // 新作业 与考试一致  'task-status'
      listVal: [
        ['场景练习', '应用症状训练临床思维能力', icon2, 'thinking-training'], 
        ['理论练习', '应用症状训练临床思维能力', icon4, 'theoretical-exercises'], 
        ['作业', '应用症状训练临床思维能力', icon1, 'task-status'],
        ['考试', '完成指定临床思维能力测试', icon3, 'exam-status'], 
        // ['查询成绩', '查询操作记录评分', icon4, 'query-results']
        ],
      icon1, icon2, icon3, icon4
    }
  },
  methods: {
    enter (val,index) {
      // if(val === 'task-status'){
      //    this.$Modal.info({
      //         title: '提示',
      //         content: '暂未开放该功能'
      //     });
      // }
      // else if(val) this.$router.replace(val)
      //   console.log(val)
       if(val){
           localStorage.setItem('DOTYPE',index)
           this.$router.push(val)
       }
    } 
  },
  mounted () {
    // this.list = this.$config.generateJSON(this.listKey, this.listVal)
  }
}
</script>
<style scoped>
    /deep/ .ivu-divider-horizontal{
        display: inline-block;
        width: 0.92rem;
        background-color: #364073;
        opacity: 0.5;
        height: 0.028rem;
    }
    @media screen and (max-height: 19rem){
      .home-content{
        height: 100%;
      }
      .main-train{
          min-height: 9.2rem;
      }
      .main-box{
          height: 9.2rem;
      }
      .main-per{
         height: 8.72rem;
      }
      .main-per-title{
          font-weight: bold;
          font-size: 0.72rem;
          margin-top: 0.6rem;
      }
      .main-per-detail{
          font-size: 0.32rem;
          margin-top: 0.4rem;
      }
      .main-per-img{
          margin-top: 0.6rem;
      }
      .main-per-btn{
          margin-top: 1.104rem;
      }
    }
    @media screen and (max-height: 16.4rem){
      .home-content{
        height: 100%;
      }
      .home-title{
          height: 2.4rem;
          padding: 0.3rem 2rem;
      }
     .title-e{
          font-size: 0.28rem;
          color: #364073;
          opacity: 0.5;
      }
      .title-c-wel{
          font-size: 0.64rem;
      }
      .main-train{
          min-height: 8rem;
      }
      .main-box{
          height: 8rem;
      }
      .main-per{
         height: 7.52rem;
      }
      .main-per-title{
          font-weight: bold;
          font-size: 0.72rem;
          margin-top: 0.6rem;
      }
      .main-per-detail{
          font-size: 0.32rem;
          margin-top: 0.2rem;
      }
      .main-per-img{
          margin-top: 0.2rem;
      }
      .main-per-btn{
          margin-top: 0.4rem;
      }

    }
</style>

