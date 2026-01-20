<template>
    <div class="chats-main-content">
        <div class="chats-main-content-scroll">
            <div class="user-chats-main" v-show="chatData&&chatData.length>0" v-for="(it,index) in chatData" :key="index">
            <div class="user-chats" v-if="it.question">
                <div class="user-chats-tool">
                    <img class="chats-img img60" :src="user.img_url">
                    <div class="chats-tool-question">{{it.question}}</div>
                    <div class="user-chats-arrow"></div>
                </div>
            </div>
            <div class="user-chats" v-if="it.answer">
                <InterrogationCard  :doctorShow="it.show" class="type-inquiry-card-img" @close="closeImg" :doctor="doctorData" />
                <div class="doctor-chats-tool">
                    <img class="chats-img img60" @mouseenter="chatsImg(doctor,it)" @mouseleave="closeImg(false)" :src="doctor.patient_head_portrait_url"/>
                    <div class="chats-tool">{{it.answer}}</div>
                    <div class="doc-chats-arrow"></div>
                </div>
            </div>
        </div>
        </div>
    </div>
</template>
<script>
  import types from '@/types'
  import InterrogationCard from '../InterrogationCard/index'
  import imgUrl from '_conf/media'

  export default {
    components: {InterrogationCard},
    props: {
      chatData: {
        ...types.PropsArray()
      }
    },
    data() {
      return {
        doctor: {},
        user: {},
        imgUrl,
        dataTime: '',
        hours: new Date().getHours(),
        minutes: new Date().getMinutes(),
        always: true,
        userInterrogationCard: false,
        userlist: [],
        doctorInterrogationCard: false,
        doctorData: {},
        maxWidth: null,
        item:null
      }
    },
    methods: {
      closeImg(val) {
        this.setCardShow(this.item,val)
      },
      // show 控制患者信息弹框的显示隐藏
      setCardShow(t,bool){
        if(this.chatData && this.chatData.length>0){
            this.chatData.map((it,k) => {
                 it.show = false
                if(it.id == t.id){
                    let item = it
                    item.show = bool
                    this.chatData.splice(k,1,item)
                }
            })
        }
      },
      chatsImg(val,t) {
        this.setCardShow(t,true)
        this.item = t
        this.doctorData = val
      },
      getTime(n) {
        return n < 10 ? `0${n}` : n
      },
    },
    mounted() {
      this.doctor = JSON.parse(localStorage.getItem('InterrogationName'))
      this.user = JSON.parse(localStorage.getItem('USERINFO'))
      this.dataTime = `${this.getTime(this.hours)}:${this.getTime(this.minutes)}`
    }
  }
</script>

<style lang="less">
    .chats-main-content{
        /*height: 100%;*/
        height: calc(100% - 0.24rem);
        width: 100%;
        padding-top: 0.8rem;
        overflow: auto;
    }
    .user-chats{
        position: relative;
    .user-chats-tool {
        margin: 0.2rem 0;
        display: flex;
        flex-direction: row-reverse;
        align-items: center;
        position: relative;
        .chats-tool-question {
            max-width: 9.2rem;
            font-family: PingFangSC-Regular;
            font-size: 0.36rem;
            color: #FFFFFF;
            background-color: #4098FF;
            padding: 0.3rem 0.4rem;
            border-radius: 0.08rem;
            margin-right: 0.4rem;
        }
        .user-chats-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            right: 1.4rem;
            width: 0;
            height: 0;
            border-width: 0.2rem 0 0.2rem 0.2rem;
            border-style: solid;
            border-color: transparent transparent transparent #4098FF;
        }
    }

    .doctor-chats-tool {
        display: flex;
        flex-direction: row;
        align-items: center;
        position: relative;

        .chats-tool{
            max-width: 9.2rem;
            font-family: PingFangSC-Regular;
            font-size: 0.36rem;
            color: #474C63;
            background-color: #F0F2F7;
            padding: 0.3rem 0.4rem;
            border-radius: 0.08rem;
            margin-left: 0.4rem;
        }

        .doc-chats-arrow{
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            left: 1.4rem;
            width: 0;
            height: 0;
            border-width: 0.2rem 0.2rem 0.2rem 0;
            border-style: solid;
            border-color: transparent #F0F2F7 transparent transparent;
        }
    }
    }
</style>
