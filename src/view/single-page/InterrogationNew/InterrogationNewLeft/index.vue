<template>
  <div class="new_left">
    <div class="new_lft_tab">
      <!-- <Anchor container=".new_lft_main"> -->
      <div
        v-for="(item, index) in tabList"
        :key="index"
        :class="item.select ? 'new_tab_single tabselect' : 'new_tab_single'"
        @click="slectTab(index)"
      >
        <p>{{ item.tabName }}</p>
        <!-- <AnchorLink :href="'#anchor'+(index+1)" :title="item.tabName" /> -->
        <div class="single_block"></div>
      </div>

  <!-- </Anchor> -->
    </div>
    <div id="lftMain" class="new_lft_main">
      <div id="anchor1" class="new_lft_single">
        <div class="new_lft_single_top">
          <div class="new_lft_single_top_left">
            <img :src="tableft1" alt="" />
            <p>患者信息</p>
          </div>
        </div>
        <div class="new_lft_single_middle">
          <div class="new_lft_single_middle_type1">
            <div class="single_type1_top">
              <img :src="docInfo.patient_head_portrait_url" alt="" />
              <div class="single_type1_top_right">
                <p class="p_top">
                  {{ docInfo.patient_name }}｜{{
                    selectSex(docInfo.patient_gender)
                  }}｜{{ docInfo.patient_age }}{{changeAgeType(docInfo.patient_age_type)}}
                </p>
                <p class="p_end">{{ docInfo.symptom }}</p>
              </div>
            </div>
            <div class="single_type1_end">
              <p><span>病情描述：</span>{{ docInfo.medical_history_representor }}</p>
            </div>
          </div>
        </div>
      </div>




      <div id="anchor2" class="new_lft_single">
        <div class="new_lft_single_top">
          <div class="new_lft_single_top_left">
            <img :src="tableft2" alt="" />
            <p>问诊</p>
          </div>
          <div v-show="visitsList.length != 0" @click="showPlain1()" class="new_lft_single_top_right">
            <div v-if="!explainShow1" class="right_flex">
              <img :src="openList" alt="" />
              <p>展开解析</p>
            </div>
            <div v-else class="right_flex">
              <img :src="hideList" alt="" />
              <p>收起解析</p>
            </div>
          </div>
        </div>
        <div class="new_lft_single_middle">
          <div v-if="visitsList.length == 0" class="single_type2_none">
            <p>暂无问诊信息</p>
          </div>
          <div v-else>
            <div
              v-for="(item2, index2) in visitsList"
              :key="index2"
              class="new_lft_single_middle_type2"
            >
              <div class="single_type2_is">
                <div style="cursor: pointer;" class="is_top">
                  <img v-if="item2.item_type == 1" :src="point" alt="" />
                  <img v-else-if="item2.item_type == 2" :src="nopoint" alt="" />
                  <img v-else-if="item2.item_type == 3" :src="error" alt="" />
                  <p @click="showAnswer(index2)">问：{{ item2.question }}</p>
                  <div v-if="item2.item_type == 1" @click="showChildCase()" class="is_top_block">
                    <p>提纲</p>
                  </div>
                  <div v-show="showLeftAnswer == index2" class="ques_wind">
                    <div class="cycle"></div>
                    <div class="ques_wind_main">
                      <div class="ques_wind_main_left">
                        <img :src="docInfo.patient_head_portrait_url" alt="">
                        <p>{{ item2.question }}</p>
                      </div>
                      <div class="ques_wind_main_right">
                        <img :src="userInfo.img_url" alt="">
                        <p>{{ item2.answer }}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div v-if="explainShow1" class="is_end_show">
                  <p><span>解析：</span>{{ item2.explain }}</p>
                </div>
                <div v-else class="is_end_hide">
                  <p><span>解析</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>




      <div id="anchor3" class="new_lft_single">
        <div class="new_lft_single_top">
          <div class="new_lft_single_top_left">
            <img :src="tableft3" alt="" />
            <p>体格检查</p>
          </div>
          <div v-show="physicalList.length != 0" @click="showPlain2()" class="new_lft_single_top_right">
            <div v-if="explainShow2" class="right_flex">
              <img :src="openList" alt="" />
              <p>展开解析</p>
            </div>
            <div v-else class="right_flex">
              <img :src="hideList" alt="" />
              <p>收起解析</p>
            </div>
          </div>
        </div>
        <div class="new_lft_single_middle">
          <div v-if="physicalList.length == 0" class="single_type2_none">
            <p>暂无体格检查信息</p>
          </div>
          <div v-else>
            <div
              v-for="(item2, index2) in physicalList"
              :key="index2"
              class="new_lft_single_middle_type2"
            >
              <div class="single_type2_is">
                <div class="is_top">
                  <img v-if="item2.item_type == 1" :src="point" alt="" />
                  <img v-else-if="item2.item_type == 2" :src="nopoint" alt="" />
                  <img v-else-if="item2.item_type == 3" :src="error" alt="" />
                  <p>{{ item2.name }}</p>
                  <div v-if="item2.item_type == 1" @click="showChildCase()" class="is_top_block">
                    <p>提纲</p>
                  </div>
                </div>
                <div v-if="!explainShow2" class="is_end_show">
                  <p><span>解析：</span>{{ item2.explain}}</p>
                </div>
                <div v-else class="is_end_hide">
                  <p><span>解析</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>




      <div id="anchor4" class="new_lft_single">
        <div class="new_lft_single_top">
          <div class="new_lft_single_top_left">
            <img :src="tableft4" alt="" />
            <p>辅助检查</p>
          </div>
          <div v-show="auxiliaryList.length != 0" @click="showPlain3()" class="new_lft_single_top_right">
            <div v-if="explainShow3" class="right_flex">
              <img :src="openList" alt="" />
              <p>展开解析</p>
            </div>
            <div v-else class="right_flex">
              <img :src="hideList" alt="" />
              <p>收起解析</p>
            </div>
          </div>
        </div>
        <div class="new_lft_single_middle">
          <div v-if="auxiliaryList.length == 0" class="single_type2_none">
            <p>暂无辅助检查信息</p>
          </div>
          <div v-else>
            <div
              v-for="(item2, index2) in auxiliaryList"
              :key="index2"
              class="new_lft_single_middle_type2"
            >
              <div class="single_type2_is">
                <div class="is_top">
                  <img v-if="item2.item_type == 1" :src="point" alt="" />
                  <img v-else-if="item2.item_type == 2" :src="nopoint" alt="" />
                  <img v-else-if="item2.item_type == 3" :src="error" alt="" />
                  <p>{{ item2.name }}</p>
                  <div v-if="item2.item_type == 1" @click="showChildCase()" class="is_top_block">
                    <p>提纲</p>
                  </div>
                </div>
                <div v-if="!explainShow3" class="is_end_show">
                  <p><span>解析：</span>{{ item2.explain }}</p>
                </div>
                <div v-else class="is_end_hide">
                  <p><span>解析</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>




      <div id="anchor5" class="new_lft_single">
        <div class="new_lft_single_top">
          <div class="new_lft_single_top_left">
            <img :src="tableft5" alt="" />
            <p>诊断</p>
          </div>
          <div v-show="diagnosisList.length != 0" @click="showPlain4()" class="new_lft_single_top_right">
            <div v-if="explainShow4" class="right_flex">
              <img :src="openList" alt="" />
              <p>展开解析</p>
            </div>
            <div v-else class="right_flex">
              <img :src="hideList" alt="" />
              <p>收起解析</p>
            </div>
          </div>
        </div>
        <div class="new_lft_single_middle">
          <div v-if="diagnosisList.length == 0" class="single_type2_none">
            <p>暂无诊断信息</p>
          </div>
          <div v-else>
            <div
              v-for="(item2, index2) in diagnosisList"
              :key="index2"
              class="new_lft_single_middle_type2"
            >
              <div class="single_type2_is">
                <div class="is_top">
                  <img v-if="item2.type == 1" :src="point" alt="" />
                  <img v-else-if="item2.type == 2" :src="nopoint" alt="" />
                  <img v-else-if="item2.type == 3" :src="error" alt="" />
                  <p><span v-if="item2.type == 1">【主要诊断】</span><span v-else-if="item2.type == 2">【次要诊断】</span><span v-else-if="item2.type == 3">【鉴别诊断】</span>{{ item2.element_name }}</p>
                  <div v-if="item2.type == 1" @click="showChildCase()" class="is_top_block">
                    <p>提纲</p>
                  </div>
                </div>
                <div v-if="!explainShow4" class="is_end_show">
                  <p><span>解析：</span>{{ item2.explain }}</p>
                </div>
                <div v-else class="is_end_hide">
                  <p><span>解析</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>




      <div id="anchor6" class="new_lft_single">
        <div class="new_lft_single_top">
          <div class="new_lft_single_top_left">
            <img :src="tableft6" alt="" />
            <p>治疗</p>
          </div>
          <div v-show="treatmentList.length != 0" @click="showPlain5()" class="new_lft_single_top_right">
            <div v-if="explainShow5" class="right_flex">
              <img :src="openList" alt="" />
              <p>展开解析</p>
            </div>
            <div v-else class="right_flex">
              <img :src="hideList" alt="" />
              <p>收起解析</p>
            </div>
          </div>
        </div>
        <div class="new_lft_single_middle">
          <div v-if="treatmentList.length == 0" class="single_type2_none">
            <p>暂无治疗信息</p>
          </div>
          <div v-else>
            <div
              v-for="(item2, index2) in treatmentList"
              :key="index2"
              class="new_lft_single_middle_type2"
            >
              <div class="single_type2_is">
                <div class="is_top">
                  <img v-if="item2.item_type == 1" :src="point" alt="" />
                  <img v-else-if="item2.item_type == 2" :src="nopoint" alt="" />
                  <img v-else-if="item2.item_type == 3" :src="error" alt="" />
                  <p>问：{{ item2.name }}</p>
                  <div v-if="item2.item_type == 1" @click="showChildCase()" class="is_top_block">
                    <p>提纲</p>
                  </div>
                </div>
                <div v-if="!explainShow5" class="is_end_show">
                  <p><span>解析：</span>{{ item2.explain }}</p>
                </div>
                <div v-else class="is_end_hide">
                  <p><span>解析</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <case-modal ref="casemodal"></case-modal>
  </div>
</template>

<script>
import tableft1 from "assets/images/tableft/tableft1.png";
import tableft2 from "assets/images/tableft/tableft2.png";
import tableft3 from "assets/images/tableft/tableft3.png";
import tableft4 from "assets/images/tableft/tableft4.png";
import tableft5 from "assets/images/tableft/tableft5.png";
import tableft6 from "assets/images/tableft/tableft6.png";
import openList from "assets/images/tableft/openList.png";
import hideList from "assets/images/tableft/hideList.png";
import point from "assets/images/tableft/point.png";
import nopoint from "assets/images/tableft/nopoint.png";
import error from "assets/images/tableft/error.png";
import caseModal from "../components/caseModal"
import { postData } from "@/api/postData";
import { getData } from "@/api/data";
export default {
  name: "InterrogationNewLeft",
  components:{ caseModal },
  props: {
    visitsList: {
      type: Array,
      default: [],
    },
    physicalList: {
      type: Array,
      default: [],
    },
    auxiliaryList: {
      type: Array,
      default: [],
    },
    diagnosisList: {
      type: Array,
      default: [],
    },
    treatmentList: {
      type: Array,
      default: [],
    }
  },
  data() {
    return {
      userInfo:{},
      openList,
      hideList,
      point,
      nopoint,
      error,
      docInfo: {},
      tableft1,
      tableft2,
      tableft3,
      tableft4,
      tableft5,
      tableft6,
      tabList: [
        {
          tabName: "患者信息",
          select: true,
        },
        {
          tabName: "问诊",
          select: false,
        },
        {
          tabName: "体格检查",
          select: false,
        },
        {
          tabName: "辅助检查",
          select: false,
        },
        {
          tabName: "诊断",
          select: false,
        },
        {
          tabName: "治疗",
          select: false,
        },
      ],
      trues: false,
      hide: false,
      explainShow1:true,
      explainShow2:true,
      explainShow3:true,
      explainShow4:true,
      explainShow5:true,
      showLeftAnswer:-1
    };
  },
  methods: {
    slectTab(index) {
      // console.log(document.getElementById('anchor'+(index+1)).offsetTop);
      document.getElementById('lftMain').scrollTop = document.getElementById('anchor'+(index+1)).offsetTop - 120
      this.tabList.forEach((element) => {
        element.select = false;
      });
      this.tabList[index].select = true;
    },
    showPlain1() {
        this.explainShow1 = !this.explainShow1
    },
    showPlain2() {
        this.explainShow2 = !this.explainShow2
    },
    showPlain3() {
        this.explainShow3 = !this.explainShow3
    },
    showPlain4() {
        this.explainShow4 = !this.explainShow4
    },
    showPlain5() {
        this.explainShow5 = !this.explainShow5
    },
    showAnswer(index) {
      if (this.showLeftAnswer == index) {
        this.showLeftAnswer = -1
      } else {
        this.showLeftAnswer = index
      }
    },
    getD() {
      postData("/v1/case/getInfo", {
        case_id: parseInt(this.$route.params.case_id),
      }).then((res) => {
        if (res.res_code == 1) {
          this.docInfo = res.data;
        } else {
          console.log(res);
        }
      });
    },
    selectSex(sex) {
      if (sex == "1") {
        return "男";
      } else {
        return "女";
      }
    },
    changeAgeType(type){
        switch (type) {
          case 1:
            return '岁' 
          case 2:
            return '月' 
          case 3:
            return '周' 
          case 4:
            return '日' 
        }
    },
    showChildCase(){
      this.$refs.casemodal.handleShowCase()
    }
  },
  mounted() {
    this.getD();
    this.userInfo = JSON.parse(localStorage.getItem("USERINFO"))
    document.getElementById('lftMain').onscroll = function() {
      var scrollTop = document.getElementById('lftMain').scrollTop
    }
  },
};
</script>

<style lang="less" scoped>
.new_left {
  width: 40%;
  // height: 85vh;
  background: #ffffff;
  margin: 10px;
  margin-right: 5px;
  border-radius: 2px 2px 0px 0px;
  /deep/ .new_lft_tab {
    .ivu-tabs-nav-wrap {
      text-align: center;
    }
    .ivu-tabs-nav-scroll {
      display: inline-block;
    }
    .ivu-tabs-nav-wrap {
      margin-bottom: -6px;
    }
  }
  .new_lft_tab {
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding-left: 35px;
    padding-right: 35px;
    border-bottom: 1px solid #ededed;
    height: 40px;
    .new_tab_single {
      // width: 56px;
      height: 40px;
      margin-left: 15px;
      margin-right: 15px;
      p {
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #9397ad;
        letter-spacing: 0;
        text-align: justify;
        line-height: 40px;
        text-align: center;
        cursor: pointer;
      }
      .single_block {
        // width: 56px;
        height: 2px;
      }
    }
    .new_tab_single:hover {
      p {
        color: #4098ff;
      }
    }
  }
  .tabselect {
    p {
      color: #4098ff !important;
    }
    /deep/.ivu-anchor-link-title{
      color: #4098ff !important;
    }
    .single_block {
      background: #4098ff !important;
    }
  }
  .new_lft_main {
    padding: 30px;
    overflow-y: auto;
    height: 80vh;
    .new_lft_single {
      margin-bottom: 50px;
      .new_lft_single_top {
        border-bottom: 1px solid #ededed;
        padding-bottom: 9.5px;
        display: flex;
        align-items: center;
        .new_lft_single_top_left {
          display: flex;
          align-items: center;
          img {
            width: 20px;
            height: 20px;
            margin-right: 5px;
          }
          p {
            font-family: PingFangSC-Medium;
            font-size: 16px;
            color: #333333;
            letter-spacing: 0;
            text-align: justify;
          }
        }
        .new_lft_single_top_right {
          margin-left: auto;
          .right_flex {
            display: flex;
            align-items: center;
            cursor: pointer;
            img {
              // width: 14px;
              height: 14px;
              margin-right: 5px;
            }
            p {
              font-family: PingFangSC-Regular;
              font-size: 14px;
              color: #4098ff;
              letter-spacing: 0;
              text-align: justify;
            }
          }
        }
      }
      .new_lft_single_middle {
        .new_lft_single_middle_type1 {
          margin-top: 19.5px;
          .single_type1_top {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            img {
              width: 80px;
              height: 80px;
              margin-right: 20px;
            }
            .single_type1_top_right {
              .p_top {
                font-family: PingFangSC-Medium;
                font-size: 16px;
                color: #333333;
                letter-spacing: 0;
                text-align: justify;
                margin-bottom: 14px;
              }
              .p_end {
                font-family: PingFangSC-Regular;
                font-size: 14px;
                color: #333333;
                letter-spacing: 0;
                text-align: justify;
              }
            }
          }
          .single_type1_end {
            p {
              font-family: PingFangSC-Regular;
              font-size: 14px;
              color: #151515;
              letter-spacing: 0;
              text-align: justify;
              line-height: 25px;
            }
            span {
              font-family: PingFangSC-Medium;
              font-size: 14px;
              color: #333333;
              letter-spacing: 0;
              text-align: justify;
              line-height: 25px;
            }
          }
        }
        .single_type2_none {
          opacity: 0.8;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #9397ad;
          letter-spacing: 0;
          text-align: justify;
          margin-top: 29.5px;
          text-align: center;
        }
        .new_lft_single_middle_type2 {
          margin-top: 20.5px;

          .single_type2_is {
            .is_top {
              display: flex;
              align-items: center;
              margin-bottom: 10px;
              position: relative;
              img {
                width: 16px;
                height: 16px;
                margin-right: 8px;
              }
              p {
                font-family: PingFangSC-Medium;
                font-size: 16px;
                color: #333333;
                letter-spacing: 0;
                text-align: justify;
              }
              .is_top_block {
                width: 38px;
                height: 18px;
                background: #e46800;
                border-radius: 2px;
                margin-left: 8px;
                cursor: pointer;
                p {
                  font-family: PingFangSC-Medium;
                  font-size: 12px;
                  color: #ffffff;
                  letter-spacing: 2px;
                  text-align: justify;
                  text-align: center;
                  line-height: 18px;
                }
              }
              .ques_wind{
                position: absolute;
                top: 20px;
                z-index: 2;
                // .cycle{
                //   width: 10px;
                //   border: 10px solid;
                //   border-color: transparent transparent rgba(229, 231, 238) transparent;
                //   border-bottom-color: hsla(0, 0%, 85%, 0.5);
                //   margin-left: 20px;
                // }
                .cycle::after{
                  content: '';
                  position: absolute;
                  left: 22px;
                  top: 15px;
                  width: 0;
                  height: 0px;
                  border-style: solid;
                  border-width: 10px;
                  border-color: #fff #fff transparent transparent;
                  transform: rotate(-45deg);
                  box-shadow: 3px -3px 3px rgba(0, 0, 0, .11);
                }
                .ques_wind_main{
                  width: 435px;
                  background: #FFFFFF;
                  box-shadow: 0 0 5px 0 rgba(54,64,115,0.20);
                  margin-top: 22px;
                  .ques_wind_main_left{
                    display: flex;
                    align-items: flex-start;
                    padding-top: 15px;
                    margin-bottom: 15px;
                  }
                  .ques_wind_main_right{
                    display: flex;
                    align-items: flex-start;
                    margin-top: 15px;
                    padding-bottom: 15px;
                  }
                  img{
                    width: 30px;
                    height: 30px;
                    border-radius: 50%;
                    margin-left: 23px;
                    margin-right: 10px;
                  }
                }
              }
            }
            .is_end_show {
              background: #f4f9ff;
              border-radius: 2px;
              border-radius: 2px;
              p {
                font-family: PingFangSC-Regular;
                font-size: 14px;
                color: #004ca6;
                letter-spacing: 0;
                text-align: justify;
                line-height: 24px;
                padding: 12px;
              }
              span {
                font-family: PingFangSC-Medium;
                font-size: 14px;
                color: #004ca6;
                letter-spacing: 0;
                text-align: justify;
                line-height: 24px;
              }
            }
            .is_end_hide {
              p {
                width: 52px;
                height: 24px;
                background: #f4f9ff;
                border-radius: 2px;
                border-radius: 2px;
                text-align: center;
              }
              span {
                font-family: PingFangSC-Medium;
                font-size: 14px;
                color: #004ca6;
                letter-spacing: 0;
                text-align: justify;
                text-align: center;
                line-height: 24px;
              }
            }
          }
        }
      }
    }
  }
}
/deep/ .ivu-anchor-ink{
  display: none;
}
/deep/ .ivu-anchor{
  display: flex;
  align-items: center;
}
/deep/.ivu-anchor-link{
  padding: 8px 0 8px 0px;
  text-align: center;
}
/deep/.ivu-anchor-wrapper{
  margin: 0;
  padding: 0;
  margin-top: 6px;
}
/deep/.ivu-anchor-link-title{
  font-family: PingFangSC-Medium;
  font-size: 14px;
  color: #9397AD;
  letter-spacing: 0;
  text-align: justify;
}
/deep/.ivu-anchor-link-title:hover{
  color: #4098FF;
}
</style>
