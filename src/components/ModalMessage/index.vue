<template>
    <div>
        <Modal v-model="isModel" :mask-closable="false" :footer-hide="true" width="536" :styles="{'top': '24.8%'}">
            <div v-if="showNumber == 1">
                <div slot="header" class="model-header">{{title}}</div>
                <div class="model-body">
                    <div class="model-body-font">诊疗表现主要从5个维度去评估，其中：</div>
                    <div class="model-body-font"><span class="model-body-font-w">系统性：</span>完成有效项越多，评分越高</div>
                    <div class="model-body-font"><span class="model-body-font-w">精准性：</span>选择的无效项越多，评分越低</div>
                    <div class="model-body-font"><span class="model-body-font-w">逻辑性：</span>诊断/鉴别诊断依据充分且准确，评分越高（多做扣分）</div>
                    <div class="model-body-font"><span class="model-body-font-w">敏捷性：</span>完成有效项越多，耗时越短，评分越高</div>
                    <div class="model-body-font"><span class="model-body-font-w">经济性：</span>完成关键项越多，花费越少，评分越高</div>
                </div>
                <Button type="primary" class="model-btn" @click="makeSure">我知道了</Button>
            </div>
            <div v-if="showNumber == 2">
                <div slot="header" class="model-header">{{title}}</div>
                <div class="model-body">
                    <div class="model-body-person">
                        <img class="model-body-person-img" :src="userData.patient_head_portrait_url" alt="">
                        <div class="model-body-person-message">
                            <div class="person-message-top">
                                <div class="person-message-name">{{userData.patient_name}}</div>
                                <div class="person-message-sex">{{userData.sex}} | {{userData.patient_nation}} | {{userData.patient_age}}</div>
                            </div>
                            <div class="person-message-content">婚姻状态：{{userData.patient_marital_status}}</div>
                            <div class="person-message-content">职业身份：{{userData.patient_occupation}}</div>
                        </div>
                    </div>
                    <div class="model-body-content">就诊科室：{{userData.patient_division}}</div>
                    <div class="model-body-content">患者症状：{{userData.symptom}}</div>
                    <div class="model-body-content">病情陈述者：{{$config.setSelf(userData.medical_history_representor)}}</div>
                    <div class="model-body-content">病情描述：{{userData.name}}</div>
                </div>
                <Button type="primary" class="model-btn" @click="makeSure">我知道了</Button>
            </div>
        </Modal>
    </div>
</template>

<script>
  import types from '@/types'

  export default {
    name: "index",
    props: {
      model: types.PropsBoolean(),
      title: types.PropsString(),
      showNumber: types.PropsString()
    },
    data(){
      return{
        isModel: false,
        userData: '',
      }
    },
    mounted() {
      this.getData()
    },
    methods: {
      makeSure(){
        this.isModel = false
      },
      getData(){
        this.userData = JSON.parse(localStorage.getItem('InterrogationName'))
      }
    },
    watch: {
      model(){
        this.isModel = true
      },
      $route(){
        this.getData()
      }
    }
  }
</script>

<style scoped lang="less">
    .model-header{
        font-family: PingFangSC-Regular;
        font-size: 20px;
        color: #474C63;
        letter-spacing: 0;
        text-align: center;
        border-bottom: 1px solid #F0F0F7;
        padding: 4px 0 20px 0;
    }
    .model-body{
        margin: 24px;
    }
    .model-body-font{
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #474C63;
        letter-spacing: 0;
        line-height: 35px;
    }
    .model-body-font-w{
        font-family: PingFangSC-Medium;
        color: #000000;
    }
    .model-btn{
        width: 180px;
        height: 46px;
        font-family: PingFangSC-Regular;
        font-size: 18px;
        color: #FFFFFF;
        letter-spacing: 0;
        text-align: center;
        margin: 10px 0 30px 50%;
        transform: translateX(-50%);
    }
    .model-body{

        .model-body-person{
            display: flex;
            padding-bottom: 10px;

            .model-body-person-img{
                width: 120px;
                height: 120px;
            }

            .model-body-person-message{
                margin-left: 30px;
                margin-top: 10px;

                .person-message-top{
                    display: flex;
                    align-items: flex-end;

                    .person-message-name{
                        font-family: PingFangSC-Medium;
                        font-size: 20px;
                        color: #474C63;
                        letter-spacing: 0;
                    }
                    .person-message-sex{
                        opacity: 0.7;
                        font-family: PingFangSC-Regular;
                        font-size: 14px;
                        color: #474C63;
                        letter-spacing: 0;
                        margin-left: 10px;
                    }
                }

                .person-message-content{
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    color: #474C63;
                    letter-spacing: 0;
                    margin-top: 15px;
                }
            }
        }
        .model-body-content{
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #474C63;
            letter-spacing: 0;
            margin-top: 15px;
        }
    }
</style>
