<template>
    <div class="content">
        <div class="back" @click="goBack">返回</div>
        <!-- <div class="status-title">请选择{{title}}</div> -->
        <div class="status-content">
            <div class="status-box" v-if="dataList.length>0">
                <Card class="status-card" dis-hover v-for="(item, index) in dataList" :key="index">
                    <div v-if="item[stateFiled] == 1" class="status-card-background">
                        <div class="card-background"></div>
                        <div class="card-radio rotateBox">
                            <div class="card-radio-box"></div>
                        </div>
                        <i-circle :percent="item.percent * 100" :size="150" trail-color="rgba(0,0,0,0)" stroke-color="rgba(96,181,255,1)">
                            <span class="circle-title">据结束</span>
                            <div class="circle-content">
                                <span class="circle-time" v-text="item.outDate < 10 ? '0' + item.outDate : item.outDate"></span><span>天</span>
                                <span class="circle-time" v-text="item.outHours < 10 ? '0' + item.outHours : item.outHours"></span><span>时</span>
                                <span class="circle-time" v-text="item.outMinutes < 10 ? '0' + item.outMinutes : item.outMinutes"></span><span>分</span>
                            </div>
                        </i-circle>
                        <!--<div style="width: 2rem; height: 0.4rem; background:linear-gradient(to right, rgba(116,201,255,1), rgba(64,152,255,1))"></div>-->
                    </div>
                    <div v-else-if="item[stateFiled] == 0" class="status-card-background-no">
                        <div class="card-background"></div>
                        <i-circle :percent="0" :size="150" trail-color="rgba(197,200,217,1)">
                            <span class="no-complete">未开始</span>
                        </i-circle>
                    </div>
                    <div v-else class="status-card-background-no" style="background-color:#E3F0FF;">
                        <div class="card-background"></div>
                        <i-circle :percent="0" :size="150" trail-color="rgba(197,200,217,0)">
                            <span class="no-complete">已结束</span>
                        </i-circle>
                    </div>
                    <div class="status-card-title">{{item.title}}</div>
                    <div class="status-card-num">病例{{item.case_count}}个</div>
                    <div class="status-card-content">
                        <div class="status-card-content-title" v-if="item.duration">{{tit}}限时：<span>{{item.duration}}分钟</span></div>
                        <div class="status-card-content-title">{{tit}}开始时间：<span>{{item.startT}}</span></div>
                        <div class="status-card-content-title">{{tit}}结束时间：<span>{{item.endT}}</span></div>
                    </div>
                    <Button :disabled="disabledBtn(item)" type="primary" ghost class="status-card-btn" @click="handleClick(item)">{{joinTitle(item)}}</Button>
                </Card>
            </div>
            <div class="no-data" v-else>
                <img class="no-time" src="../../../assets/images/no-time.png"/>
                <p class="no-title">暂无{{title}}</p>
            </div>
        </div>
        <div class="status-page" v-if="dataList.length>0">
            <Page :current="PageNums" :total="count" simple class="page_data"  @on-change="pageChange" :page-size="pageSize"/>
            <div class="status-page-num">共{{count}}场</div>
        </div>
    </div>
</template>
<script>
    import {postData} from "@/api/postData"
    import { mapState } from 'vuex'
    export default {
        data() {
            return {
                PageNums: 1,
                pageSize: 4,
                count: null,
                title: '',
                tit: '',
                listUrl: '',
                enterUrl: '',
                type: null,
                stateFiled: '',
                dataList: []
            }
        },
        computed: {
            ...mapState(['SECREEN_WIDTH'])
        },
        watch:{
            $route(_new){
              this.inits(_new)
            },
            SECREEN_WIDTH(_new){
                this.setGetList(_new)
            }
        },
        methods: {
            setGetList(_new){
                if(_new<1600) this.pageSize = 3
                else this.pageSize = 4
                this.getList()
            },
            goBack(){
                this.$router.push({path:'/home'})
            },
            inits(v){
               if(v.name==='exam-status') this.setPageInit(1)
               else if(v.name==='task-status') this.setPageInit(0)
            },
            joinTitle(item){
               if(item.room_state == -1 || item.homework_state == -1) return '已结束'
               return item.join_state == 2 ? '已参加' : item.join_state == 1 ? '继续'+this.tit : '加入'+this.tit
            },
            disabledBtn(item){
               if(item.room_state == -1 || item.homework_state == -1 || item.join_state == 2) return true
               return false
            },
            setPageInit(type){
                this.stateFiled = type ? 'room_state' : 'homework_state'
                this.type = type
                this.title = type ? '考场' : '作业'
                this.tit = type ? '考试' : '作业'
                this.listUrl = type ? '/v1/exam/getList' : '/v1/homework/getList'
                this.enterUrl = type ? '/v1/exam/start' : '/v1/homework/start'
            },
            setUserTime(){
                this.dataList.forEach( (item, index) => {
                    new Promise((resolve, reject) => {
                        this.setPercent(item, index)
                        resolve()
                    }).then(() => {
                        this.getUserTime(new Date(item.endTime), new Date(), new Date(item.startTime),  item, index)
                    })
                })
            },
            setPercent(item, index){
                item.percent = (new Date(item.endTime).getTime() - new Date().getTime()) / (new Date(item.endTime).getTime() - new Date(item.startTime).getTime())
                if(item[this.stateFiled]) this.$nextTick(() => {
                  if(document.querySelectorAll('.rotateBox')[index])  document.querySelectorAll('.rotateBox')[index].style.transform = `rotate(-${(1 - item.percent)*360}deg)`
                })
            },
            getUserTime(endTime, newTime, startTime, item, index){
                item.startT = this.$config.formatTime(startTime).slice(5)
                item.endT = this.$config.formatTime(endTime).slice(5)
                item.outMonth = endTime.getMonth() - newTime.getMonth()
                let intervalTime = parseInt((new Date(item.endTime).getTime() - newTime.getTime())/1000)
                if(new Date(item.endTime).getTime() < newTime.getTime()){
                    item[this.stateFiled] = -1
                }else{
                    item.outSecond = intervalTime % 60
                    item.outMinutes = parseInt(intervalTime / 60) % 60
                    item.outHours = parseInt(intervalTime / 3600) % 24
                    item.outDate = parseInt(intervalTime / (3600 * 24))
                    console.log(item.outDate, 'item.outDate');
                }
                this.setIntervalTime(item, index)
            },
            setIntervalTime(item, index){
                setInterval(() => {
                    if(item.outSecond == 0 && item.outMinutes == 0 && item.outHours == 0 && item.outDate == 0 ) item[this.stateFiled] = -1
                    item.outSecond -= 1
                    if(item.outSecond < 0) {
                        item.outSecond = 59
                        item.outMinutes -= 1
                        this.setPercent(item, index)
                        if(item.outMinutes < 0){
                            item.outMinutes = 59
                            item.outHours -= 1
                            if(item.outHours < 0){
                                item.outHours = 59
                                item.outDate -= 1
                            }
                        }
                    }
                    this.$forceUpdate()
                },1000)
            },
            handleClick(item){
                let d = this.type ? {exam_id: item.id} : {homework_id: item.id}
                postData(this.enterUrl, d).then((res) => {
                    if(res.res_code === 1){
                        item.dateTime = item.join_state ? item.join_time : new Date()
                        localStorage.setItem('CASEITEM',JSON.stringify({...item, hour: 0, minute: 0, second: 0, type: this.type, methods: item.type }))
                        let url = this.type ? 'exam-case' : 'task-case'
                        this.$router.replace({ path: url, query: {id: item.id}})
                    }
                })
            },
            pageChange(val) {
                this.PageNums = val
                this.getList()
            },
            getList() {
                postData(this.listUrl, { page_size: this.pageSize, page_num: this.PageNums }).then(res => {
                    if(res.res_code == 1) {
                        this.count = res.data.count
                        res.data.list.forEach(item => {
                            item.startTime = String(new Date(item.start_time))
                            item.endTime = String(new Date(item.end_time))
                        })
                        this.dataList = res.data.list
                        this.setUserTime()
                    }
                })
            }
        },
        created() {
            new Promise((resolve,reject) => {
                this.inits(this.$route)
                resolve()
            }).then(() => {
                this.setGetList(this.SECREEN_WIDTH)
            })
        },
    }
</script>
<style scoped lang="less">
    .back{
        width: 1.6rem;
        height: 0.76rem;
        margin-top: 0.2rem;
        position: absolute;
        text-align: center;
        font-family: PingFangSC-Regular;
        font-size: 0.32rem;
        cursor: pointer;
        left: 0;
        background: #4098FF;
        border-radius: 0 1.64rem 1.64rem 0;
        line-height: 0.76rem;
        color: #fff;
        z-index: 1;
    }
   .no-data{
        width: inherit;
        text-align: center;
        .no-time{
            width: 6.4rem;
        }
        .no-title{
            margin-top: 0.6rem;
            font-family: PingFangSC-Regular;
            font-size: 0.4rem;
            color: #474C63;
            letter-spacing: 0.0234rem;
            text-align: center;
        }
   }
    .content {
        width: 100%;
        background-color: #fff;
    }

    .status-content {
        padding: 1.4rem;
    }

    .status-title {
        height: 1.12rem;
        width: 100%;
        font-family: PingFangSC-Regular;
        font-size: 0.4rem;
        color: #474C63;
        letter-spacing: 0.0234rem;
        text-align: justify;
        display: flex;
        align-items: center;
        border-bottom: 0.02rem solid #F0F0F7;
        padding-left: 0.4rem;
    }

    .status-box {
        width: 100%;
        display: flex;
        justify-content: space-around;

        .status-card {
            width: 7.16rem;
            height: 12.02rem;
            text-align: center;
            display: flex;
            justify-content: center;
            box-shadow: 0 0 0.24rem 0 rgba(64,152,255,0.23);

            .status-card-background{
                width: 4rem;
                height: 4rem;
                border-radius: 50%;
                background-color: rgba(64, 152, 255, .23);
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                margin: 0 auto;
            }
            .status-card-background-no{
                width: 4rem;
                height: 4rem;
                border-radius: 50%;
                background-color: rgba(226,228,237,1);
                display: flex;
                align-items: center;
                justify-content: center;
                position: relative;
                margin: 0 auto;

                .no-complete{
                    font-family: PingFangSC-Regular;
                    font-size: 0.4rem;
                    color: #474C63;
                    letter-spacing: 0;
                }
            }
        }
    }
    .circle-title{
        font-family: PingFangSC-Regular;
        font-size: 0.32rem;
        color: #474C63;
        letter-spacing: 0;
    }
    .circle-content{
        margin-top: 0.32rem;
        font-size: 0.28rem;

        .circle-time{
            background: #E3F0FF;
            border-radius: 0.06rem;
            margin: 0 0.1rem;
        }
    }
    .card-background{
        width: 2.68rem;
        height: 2.68rem;
        background-color:#fff;
        border-radius: 50%;
        position: absolute;
        box-shadow: 0 0 0.18rem 0 rgba(64,152,255,0.30);
    }
    .card-radio{
        width: 2.68rem;
        height: 2.68rem;
        background-color:rgba(0,0,0,0);
        border-radius: 50%;
        position: absolute;
        z-index: 1;
    }
    .card-radio-box{
        height: 0.3rem;
        width: 0.3rem;
        border-radius: 50%;
        background-color:#fff;
        position: absolute;
        top: -0.2rem;
        left: 1.2rem;
        box-shadow: 0 0 0.1rem 0 rgba(64,152,255,0.43);
        z-index: 1
    }
    .status-card-title{
        font-family: PingFangSC-Medium;
        font-size: 0.4rem;
        color: #474C63;
        letter-spacing: 0;
        text-align: center;
        margin-top: 0.4rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .status-card-num{
        font-family: PingFangSC-Regular;
        font-size: 0.32rem;
        color: #474C63;
        letter-spacing: 0;
        text-align: center;
        margin-top: 0.24rem;
    }
    .status-card-content{
        margin-top: 0.5rem;
        border-top: 0.02rem solid rgba(64,152,255,0.15);
        width: 100%;
        text-align: left;
        padding: 0.2rem 0 1.28rem 0;

        .status-card-content-title{
            margin-left: 0.6rem;
            font-family: PingFangSC-Medium;
            font-size: 0.36rem;
            color: #474C63;
            letter-spacing: 0;
            margin-top: 0.4rem;

            span{
                font-family: PingFangSC-Regular;
                font-size: 0.36rem;
                color: #000000;
                letter-spacing: 0;
                line-height: 0.5rem;
            }
        }
    }
    .status-card-btn{
        width: 5.96rem;
        height: 0.92rem;
        font-family: PingFangSC-Regular;
        font-size: 0.4rem;
    }
    .status-page{
        width: 100%;
        display: flex;
        justify-content: center;
        align-items: center;

        .status-page-num{
            opacity: 0.5;
            font-family: PingFangSC-Regular;
            font-size: 0.36rem;
            color: #474C63;
            letter-spacing: 0.021rem;
            text-align: justify;
        }
    }
    /deep/ .ivu-card-body{
        width: 100%;
    }
    .ivu-btn-primary:hover{
        background: #4098FF;
        color: #fff;
        box-shadow: 0 0 0.14rem 0 rgba(64,152,255,0.50);
    }
    .ivu-btn-primary[disabled]{
        background: #C5C8D9;
        color: #fff
    }
    /deep/ path{
        background: linear-gradient(to right, rgba(116,201,255,1), rgba(64,152,255,1)) !important;
    }
    .page_data{
        font-size: 0.4rem;
    }
    @media screen and (max-height: 688px) {
        /deep/ .status-content {
            padding: .4rem;
        }
    }
</style>
