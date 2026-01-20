<template>
  <Modal
    class="anwser-card"
    @on-cancel="closeModal"
    :width="900"
    :mask-closable="false"
    footer-hide
    v-model="show"
  >
    <div>
      <p class="grey-medium1 ah-title" slot="title">参考答案</p> 
      <!-- 诊断 --> 
      <div v-for="(item,index) in anwserData" :key="'item'+index">
        
        <div class="anwer-body">
          <div class="head">
            <!-- <img class="type-imgs" :src="correct" /> -->
            <span
              v-if="type == 1"
              class="grey-medium1"
            >{{$config.getDiagnosisName(item.type)}}诊断：{{item.name}}</span>
            <span v-if="type == 2" class="grey-medium1">护理 > {{item.nursing_level.nursing_level}}</span>
            <span
              v-if="type == 3"
              class="grey-medium1"
            >{{item.medicine_type}}分类 > {{item.primary_classification}} > {{item.secondary_classification}}</span>
            <span v-if="type == 4" class="grey-medium1">手术</span>
            <div class="right-type">
              <img class="type-imgs" :src="correct" />
              <span class="grey-regular2">已选择</span>
              <img style="margin-left: 1rem;" class="type-imgs" :src="noChoice" />
              <span class="grey-regular2">未选择</span>
            </div>
          </div>
          <div v-if="type == 1" class="anwser-details">
            <p style="margin-bottom: 20px" class="grey-regular1">诊断依据</p> 
            <p v-if="item.support.talk.length != 0 || item.support.physics.length != 0 || item.support.assist.length != 0">支持依据</p>
            <div>
              <div v-if="item.support&&item.support.talk&&item.support.talk.length>0">
              <div
                class="card-item"
                v-for="l in item.support.talk"
                v-if="l.qa"
                :key="l.id"
              >
                <img class="card-img" v-if="l.right_state == 2" src="../assets/case/correct.png" />
                <img class="card-img" v-if="l.right_state == 0" src="../assets/case/no-choice.png" />
                <img class="card-img2" src="../assets/case/interrogation.png" />
                <p class="card-text">{{l.qa.question}}</p>
              </div>
            </div>
            <!-- 体检 -->
            <div
              v-if="item.support.physics&&item.support.physics.length>0"
              class="card-item"
              v-for="p in item.support.physics"
              :key="p.id"
            >
              <img class="card-img" v-if="p.right_state == 2" src="../assets/case/correct.png" />
              <img class="card-img" v-if="p.right_state == 0" src="../assets/case/no-choice.png" />
              <img class="card-img2" src="../assets/case/physical-examination.png" />
              <p class="card-text">
                {{p.physical.third_name}}
                <!-- <span v-if="p.source_name_part_2">> {{p.source_name_part_2}}</span> -->
              </p>
            </div>
            <!-- 辅检 -->
            <!-- 最后一条数据 -->
            <div
              v-if="item.support.assist&&item.support.assist.length>0"
              class="card-item"
              v-for="s in item.support.assist"
              :key="s.id"
            >
              <img class="card-img" v-if="s.right_state == 2" src="../assets/case/correct.png" />
              <img class="card-img" v-if="s.right_state == 0" src="../assets/case/no-choice.png" />
              <img class="card-img2" src="../assets/case/accessory-examination.png" />
              <p class="card-text">
                {{s.assistant.third_name}}
                <!-- <span v-if="s.source_name_part_2">> {{s.source_name_part_2}}</span> -->
              </p>
            </div>
            
            <p v-if="item.no_support.talk.length != 0 || item.no_support.physics.length != 0 || item.no_support.assist.length != 0">排除依据</p>
            <div v-if="item.no_support&&item.no_support.talk&&item.no_support.talk.length>0">
              <div
                class="card-item"
                v-for="l in item.no_support.talk"
                v-if="l.qa"
                :key="l.id"
              >
                <img class="card-img" v-if="l.right_state == 2" src="../assets/case/correct.png" />
                <img class="card-img" v-if="l.right_state == 0" src="../assets/case/no-choice.png" />
                <img class="card-img2" src="../assets/case/interrogation.png" />
                <p class="card-text">{{l.qa.question}}</p>
              </div>
            </div>
            <!-- 体检 -->
            <div
              v-if="item.no_support.physics&&item.no_support.physics.length>0"
              class="card-item"
              v-for="p in item.no_support.physics"
              :key="p.id"
            >
              <img class="card-img" v-if="p.right_state == 2" src="../assets/case/correct.png" />
              <img class="card-img" v-if="p.right_state == 0" src="../assets/case/no-choice.png" />
              <img class="card-img2" src="../assets/case/physical-examination.png" />
              <p class="card-text">
                {{p.physical.third_name}}
                <!-- {{p.source_name_part_1}} -->
                <!-- <span v-if="p.source_name_part_2">> {{p.source_name_part_2}}</span> -->
              </p>
            </div>
            <!-- 辅检 -->
            <!-- 最后一条数据 -->
            <div
              v-if="item.no_support.assist&&item.no_support.assist.length>0"
              class="card-item"
              v-for="s in item.no_support.assist"
              :key="s.id"
            >
              <img class="card-img" v-if="s.right_state == 2" src="../assets/case/correct.png" />
              <img class="card-img" v-if="s.right_state == 0" src="../assets/case/no-choice.png" />
              <img class="card-img2" src="../assets/case/accessory-examination.png" />
              <p class="card-text">
                {{s.assistant.third_name}}
                <!-- {{s.source_name_part_1}} -->
                <!-- <span v-if="s.source_name_part_2">> {{s.source_name_part_2}}</span> -->
              </p>
            </div>
            </div>
          </div>
          <!-- 护理 -->
          <div v-if="type == 2" class="anwser-details">
            <div class="card-item" v-if="item.nursing_routine">
              <img class="card-img" v-if="item.right_state == 2" src="../assets/case/correct.png" />
              <img class="card-img" v-if="item.right_state == 0" src="../assets/case/no-choice.png" />
              <p class="card-text">护理常规：{{item.nursing_routine.nursing_routine}}</p>
            </div>
            <div class="card-item" v-if="item.treatment_diet&&item.treatment_diet.length>0">
              <span class="card-img"></span>
              <p class="card-text">
                膳食：
                <span v-for="d in item.treatment_diet" :key="d.id">{{d.diet}}</span>
              </p>
            </div>
            <div class="card-item" v-if="item.treatment_position">
              <p class="card-text">体位：{{item.treatment_position.position}}</p>
            </div>
            <div class="card-item" v-if="item.treatment_nursing&&item.treatment_nursing.length>0">
              <span class="card-img"></span>
              <p class="card-text">
                护理项目：
                <span v-for="n in item.treatment_nursing" :key="n.id">{{n.nursing}}</span>
              </p>
            </div>
            <div
              class="card-item"
              v-if="item.treatment_manipulation&&item.treatment_manipulation.length>0"
            > <span class="card-img"></span>
              <p class="card-text">
                操作：
                <span v-for="n in item.treatment_manipulation" :key="n.id">{{n.manipulation}}</span>
              </p>
            </div>
            <!-- 最后一条数据 -->
            <div class="card-item2" v-if="nursingReasons(item)">
              <span class="card-img"></span>
              <p class="card-text log-and-answer-content">
                应用理由：
                <span v-html="nursingReasons(item)"></span>
              </p>
            </div>
          </div>
          <!-- 药品 -->
          <div v-if="type == 3" class="anwser-details">
            <div class="card-item">
              <img class="card-img" v-if="item.right_state == 2" src="../assets/case/correct.png" />
              <img class="card-img" v-if="item.right_state == 0" src="../assets/case/no-choice.png" />
              <p class="card-text">药物名称：{{item.medicine_name}}</p>
            </div>
            <div class="card-item">
              <span class="card-img"></span>
              <p class="card-text">药物用法：{{item.usage}}</p>
            </div>
            <div class="card-item">
              <span class="card-img"></span>
              <p class="card-text">药物剂量：{{item.dosage}}</p>
            </div>
            <div class="card-item">
              <span class="card-img"></span>
              <p class="card-text">时间间隔：{{item.frequency}}</p>
            </div>
            <!-- 最后一条数据 -->
            <div class="card-item2" v-if="item.reason_for_using">
              <span class="card-img"></span>
              <p class="card-text log-and-answer-content">应用理由：{{item.reason_for_using}}</p>
            </div>
          </div>
          <!-- 手术 -->
          <div v-if="type == 4" class="anwser-details">
            <div class="card-item">
              <p class="card-text">手术名称：{{item.operation}}</p>
            </div>
            <!-- 最后一条数据 -->
            <div class="card-item2">
              <p class="card-text log-and-answer-content">应用理由：{{item.reason_for_using}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script>
import correct from "assets/case/correct.png";
import noChoice from "assets/case/no-choice.png";
export default {
  name: "",
  props: {
    isShow: {},
    type: {
      type: Number,
      default:1
    }, // 1 诊断 2 护理 3 药品 4 手术
    anwserData: {
      type:[Array,Object],
    },
  },
  data() {
    return {
      show: false,
      correct,
      noChoice,
    };
  },
  watch: {
    isShow(_new) {
      this.show = _new;
    },
    anwserData(_new) {},
  },
  methods: {
    closeModal() {
      this.show = false;
      this.$emit("close");
    },
    setReasonForUsing(flied) {
      let text = "";
      if (this.anwserData[flied] && this.anwserData[flied].length > 0) {
        this.anwserData[flied].forEach((t) => {
          text += t.reason_for_using;
        });
      }
      return text;
    },
    nursingReasons(item) {
      
      let t1 =
        item.nursing_level &&
        item.nursing_level.reason_for_using;
      let t2 =
        item.nursing_routine &&
        item.nursing_routine.reason_for_using;
      let t3 =
        item.treatment_position &&
        item.treatment_position.reason_for_using;
      let res = ""  
      
      if(t1 === null){
        t1 = ''
      }
      if(t2 === null){
        t2 = ''
      }
      if(t3 === null){
        t3 = ''
      }

      
      if (t1 + t2 + t3 == 0) return "";
      return t1 + t2 + t3;
    },
  },
};
</script>

<style lang="less" scoped>
.anwser-card /deep/ .ivu-modal-body {
  padding: 0 !important;
}
.ah-title {
  text-align: center;
  border-bottom: 1px solid #ddd;
  padding: 16px 0;
}
.anwer-body {
  padding: 0 30px;
  min-height: 6rem;
  .head {
    display: flex;
    align-items: center;
    position: relative;
    border-bottom: 1px solid #ddd;
    padding: 16px 0;
    .right-type {
      position: absolute;
      right: 0;
      display: flex;
      align-items: center;
    }
  }
  .type-imgs {
    width: 0.34rem;
    height: 0.34rem;
    margin-right: 0.2rem;
  }
  .anwser-details {
    padding: 20px;
  }
  .card-item {
    margin-bottom: 20px;
  }
  .card-item,
  .card-item2 {
    display: flex;
    align-items: center;
    .card-img {
      margin-right: 26px;
      width: 18px;
      height: 18px;
    }
    .card-img2 {
      margin-right: 10px;
    }
    .card-text {
      font-family: PingFangSC-Regular;
      font-size: 16px;
      color: #474c63;
      letter-spacing: 0.93px;
    }
  }
}
</style>