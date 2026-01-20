<template>
  <div class="new_right">
    <div class="new_right_type1">
      <div class="type1_top">
        <div v-if="chatList.length == 0" class="type1_top_none">
          <img
            :src="wechat"
            alt=""
          />
          <p>请选择问题开始问诊吧～</p>
        </div>
        <div v-else class="type1_top_is">
          <div v-for="(item, index) in chatList" :key="index" class="type1_top_is_block">
            <div class="type1_top_is_block_right">
              <div class="is_block_right">
                <div class="is_block_right_cycle"></div>
                <p>{{item.question}}</p>
              </div>
              <img :src="userInfo.img_url" alt="">
            </div>
            <div class="type1_top_is_block_left">
              <img :src="Interrogation.patient_head_portrait_url" alt="">
              <div class="is_block_left">
                <div class="is_block_left_cycle"></div>
                <p>{{item.answer}}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="type1_middle">
        <div class="type1_middle_left">
          <p>选择问题类型：</p>
        </div>
        <div class="type1_middle_right">
          <p>{{singName}}</p>
          <img @click="showSingle()" :src="select" alt="" />
          <div v-show="showSing" class="type1_middle_right_block">
            <div v-for="(item, index) in questionList" :key="index" class="type1_block_single">
              <p @click="selectGroup(item)">{{item.groupname}}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="type1_end">
        <div v-for="(item, index) in questionList" :key="index" v-show="singName == '' ? true : item.groupname == singName ? true : false" class="type1_end_single">
          <div class="type1_end_single_top">
            <div class="block"></div>
            <p>{{item.groupname}}</p>
          </div>
          <div v-for="(itemchilden, index) in item.childen" :key="index" class="type1_end_single_middle">
            <span :id="'spanlis'+itemchilden.id" @click="handleAddQues(itemchilden.id)">{{itemchilden.question}}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import select from "assets/images/tabright/select.png";
import wechat from "assets/images/tabright/wechat.png";
import { getData } from "@/api/data";
import { postData } from '@/api/postData';
export default {
  name: "InterrogationNewRight",
  data() {
    return {
      select,
      wechat,
      chatList:[],
      questionList:[],
      showSing:false,
      singName:"",
      userInfo:{},
      Interrogation:{},
      questionShowText:0
    };
  },
  methods: {
    getD() {
      postData("/v1/common/getInquireCategory").then((res) => {
        if (res.res_code == 1) {
          postData("/v1/exercise/getInquireList").then((res2) => {
              // let add = []
              // res.data.forEach(element => {
              //     add.push(element.talk_group)
              // });
              // add = [...new Set(add)]
              // let ass = []
              // add.forEach(it => {
              //     ass.push({
              //         groupname:it,
              //         childen:[]
              //     })
              // })
              // for (let f = 0; f < res.data.length; f++) {
              //    for (let d = 0; d < ass.length; d++) {
              //       if (ass[d].groupname == res.data[f].talk_group) {
              //           ass[d].childen.push(res.data[f])
              //       }
              //    }
              // }
              // console.log(ass);
              let add = []
              res.data.forEach(element => {
                  add.push({
                    groupname:element.title,
                    childen:res2.data[element.title] ? res2.data[element.title] : []
                  })
              });
              console.log(add);
              this.questionList = add
              this.singName = this.questionList[0].groupname
          })
        }
      });
    },
    // 查询问诊聊天记录
    getTalkHistory() {
      postData("v1/exercise/getCheckedInquiries").then((res) => {
        if (res.res_code == 1) {
          this.chatList = res.data;
        }
      });
    },
    showSingle() {
      this.showSing = !this.showSing
    },
    selectGroup(it) {
      if (this.singName == it.groupname) {
        this.singName = ''
      } else {
        this.singName = it.groupname
      }
      this.questionShowText = it.groupname
      this.showSingle()
    },
    handleAddQues(id) {
       document.getElementById('spanlis'+id).style.opacity = "0.5"
       postData('/v1/exercise/addInquire', {inquire_id:id}).then((res) => {
         if (res.res_code == 1) {
           this.getTalkHistory()
           this.$parent.getTalkHistory()
         } else {
           console.log(res);
         }
       })
    }
  },
  mounted() {
    this.userInfo = JSON.parse(localStorage.getItem("USERINFO"))
    this.Interrogation = JSON.parse(localStorage.getItem("InterrogationName"))
    this.getD();
    this.getTalkHistory();
  },
};
</script>

<style lang="less" scoped>
.new_right {
  width: 60%;
  // height: 100vh;
  background: #ffffff;
  margin: 10px;
  margin-left: 5px;
  border-radius: 2px 2px 0px 0px;
  .new_right_type1 {
    .type1_top {
      height: 43vh;
      overflow: auto;
      position: relative;
      .type1_top_none {
        img {
          width: 100px;
          height: 100px;
          position: absolute;
          left: 0;
          right: 0;
          margin: auto;
          top: 100px;
        }
        p {
          opacity: 0.8;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #9397ad;
          letter-spacing: 0;
          text-align: justify;
          position: absolute;
          left: 0;
          right: 0;
          margin: auto;
          top: 230px;
          text-align: center;
        }
      }
      .type1_top_is{
        padding: 30px;
        .type1_top_is_block{
          img{
            width: 50px;
            height: 50px;
            border-radius: 50%;
          }
          .type1_top_is_block_right{
            display: flex;
            align-items: flex-start;
            margin-top: 16px;
            margin-bottom: 16px;
            .is_block_right{
              margin-left: auto;
              // height: 36px;
              background: #4098FF;
              border-radius: 5px;
              margin-right: 20px;
              max-width: 550px;
              position: relative;
              p{
                font-family: PingFangSC-Regular;
                font-size: 16px;
                color: #FFFFFF;
                letter-spacing: 0;
                text-align: justify;
                text-align: left;
                // line-height: 36px;
                margin-left: 20px;
                margin-right: 20px;
                margin-top: 7px;
                margin-bottom: 7px;
              }
              .is_block_right_cycle{
                position: absolute;
                width: 20px;
                border: 10px solid;
                border-color: transparent transparent transparent #4098FF;
                top: 8px;
                right: -20px;
              }
            }
          }
          .type1_top_is_block_left{
            display: flex;
            align-items: flex-start;
            margin-top: 16px;
            margin-bottom: 16px;
            .is_block_left{
              background: #F0F2F7;
              border-radius: 5px;
              margin-left: 20px;
              max-width: 550px;
              position: relative;
              p{
                font-family: PingFangSC-Regular;
                font-size: 16px;
                color: #333333;
                letter-spacing: 0;
                text-align: justify;
                text-align: left;
                // line-height: 36px;
                margin-left: 20px;
                margin-right: 20px;
                margin-top: 7px;
                margin-bottom: 7px;
              }
              .is_block_left_cycle{
                position: absolute;
                width: 20px;
                border: 10px solid;
                border-color: transparent #F0F2F7 transparent transparent;
                top: 8px;
                left: -20px;
              }
            }
          }
        }
      }
    }
    .type1_end {
      height: 37vh;
      padding: 30px;
      padding-top: 0;
      overflow: auto;
      .type1_end_single {
          margin-top: 30px;
        .type1_end_single_top {
          display: flex;
          align-items: center;
          p {
            font-family: PingFangSC-Medium;
            font-size: 16px;
            color: #4098ff;
            letter-spacing: 0;
          }
          .block {
            width: 4px;
            height: 18px;
            background: #4098ff;
            margin-right: 8px;
          }
        }
        .type1_end_single_middle {
          margin-top: 12px;
          margin-left: 12px;
          span{
            font-family: PingFangSC-Regular;
            font-size: 14px;
            color: #333333;
            letter-spacing: 0;
            text-align: justify;
            cursor: pointer;
          }
        }
      }
    }
    .type1_middle {
      display: flex;
      align-items: center;
      height: 41px;
      border-top: 1px solid #ededed;
      border-bottom: 1px solid #ededed;
      position: relative;
      .type1_middle_left {
        margin-right: auto;
        p {
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 0;
          text-align: justify;
          margin-left: 30px;
        }
      }
      .type1_middle_right {
        display: flex;
        align-items: center;
        margin-right: 30px;
        p {
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #333333;
          letter-spacing: 0;
          text-align: justify;
          margin-right: 8px;
        }
        img {
          width: 18px;
          cursor: pointer;
        }
        .type1_middle_right_block{
          position: absolute;
          width: 150px;
          top: 30px;
          right: 0;
          background: #FFFFFF;
          box-shadow: 0 2px 5px 0 rgba(54,64,115,0.20);
          border-radius: 2px;
          border-radius: 2px;
          padding-bottom: 12px;
          .type1_block_single{
            margin-top: 12px;
            margin-left: 12px;
            p{
              cursor: pointer;
              font-family: PingFangSC-Regular;
              font-size: 14px;
              color: #333333;
              letter-spacing: 0;
            }
            p:hover{
              color: #4098FF;
            }
          }
        }
      }
    }
  }
}
</style>
