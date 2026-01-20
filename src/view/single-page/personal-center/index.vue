<template>
   <div class="case">
        <ranking v-if="isRank" :isShow="rankingShow" @close="rankingClose" :title="rankingTitle" :type="rankingType"/>
        <see :detail-data="tableRowData" title="个人资料" :show-modal='detailShow' @close="close" />
        <CaseHead :isTime="isTime" :patient-data="patientData" @seePatientInfo="seePatientInfo" :back="back"  />
        <div class="case-main-pers-record" style="height: calc(100% - 3.2rem)">
            <div v-if="activeItem&&hInfo" class="statistics-view">
                <span>{{getTypeTitle}}次数：{{hInfo.r_count}}</span>
                <span v-if="activeItem == 1" class="s-item">平均时长：{{getAvgtime}}</span>
                <span v-if="activeItem == 1" class="s-item">班级排名：{{hInfo.in_grade_sort_num}}</span>
                <span v-if="activeItem == 2" class="s-item">综合排名：{{hInfo.in_grade_sort_num}}</span>
                <span v-if="activeItem != 3&&isRank" @click="toSee" class="see-item">查看</span>
            </div>
            <hr v-if="activeItem" class="hr" />
            <Row v-if="activeItem" class="case-table-head" style="width: calc(100% - 6.34rem)">
                <Col :span="4">提交时间</Col><Col :span="6">{{headTitle}}</Col><Col :span="6">{{headTitle2}}</Col>
                <Col :span="3">评分</Col><Col :span="5" class="last">操作</Col>
            </Row>
            <hr v-if="activeItem" class="hr" />
            <div class="content" :style="activeItem ? '' : 'margin-top: 2.06rem;'">
                <div class="case-menu">
                    <div class="case-menu-item" v-for="(m,i) in menuList" :class="m.active ? 'menu-active' : ''"  @mouseenter="menuMouse(i, true)" @mouseleave="menuMouse(i, false)"  @click="menuCli(i, true)" :key="i">
                        <div v-if="m.active" class="item-active"></div>
                        <Icon class="menu-item-img" v-if="m.img == 'ability'" style="font-size: 0.44rem" :color="m.active ? '#4098FF' : '#474C63'" type="ios-paper" />
                        <img class="menu-item-img" v-else :class="'menu-item-img'+i" :src="m.active ? m.img[1] : m.img[0]" />
                        <span>{{m.title}}</span>
                    </div>
                </div>
                <div class="content-main" :style="activeItem ? 'padding-top: 0.6rem;' : ''">
                    <div class="abil" v-show="activeItem == 0">
                        <div class="ab-left ab-item">
                            <div class="ab-head">
                                <span class="tit">系统能力</span>
                                <Poptip placement="bottom-start" trigger="hover" title="">
                                    <div slot="content">
                                        <p>系统性：考察学员整体诊疗能力是否全面。诊疗过程中正确率越高，评分越高。</p>
                                        <p>逻辑性：考察学员的诊断、治疗是否有据可依。诊断依据越准确，评分越高。</p>
                                        <p>精准性：考察学员的诊疗能力都准确率。正确率越高，评分越高。</p>
                                        <p>敏捷性：考察学员诊疗思维的熟练程度、 反应速度。诊疗耗时越少，评分越高。</p>
                                        <p>经济性：考察学员诊疗费用把控能力。花费越少，评分越高。</p>
                                    </div>
                                    <Icon :size="18" type="md-help-circle" />
                                </Poptip>
                                <div class="ab-right">
                                    <span>综合评分：</span>
                                    <Rate disabled show-text allow-half v-model="valueCustom">
                                        <span style="color: red">{{ valueCustom }}</span>
                                    </Rate>
                                </div>
                            </div>
                            <div style="flex:1;height: 7.2rem;margin-top:0.2rem;">
                                <div style="width: 100%; height: 100%" id="system-capability"></div>
                            </div>
                        </div>
                        <div class="ab-item">
                             <div class="ab-head">
                                <span class="tit">诊疗能力</span>
                                <Poptip trigger="hover" placement="bottom-start" title="">
                                    <div slot="content">
                                        <p>问诊：考察学员问诊的有效性。问诊有效性越高，评分越高。</p>
                                        <p>查体：考察学员体格检查的有效性。体格检查项正确率越高，评分越高。</p>
                                        <p>辅检：考察学员辅助检查的准确性。辅助检查项准确率越高，评分越高。</p>
                                        <p>诊断：考察学员诊断思维能力。诊断准确率越高，评分越高。</p>
                                        <p>治疗：考察学员综合治疗能力。花费越少，有效性越高，评分越高。</p>
                                    </div>
                                    <Icon :size="18" type="md-help-circle" />
                                </Poptip>
                                <div class="ab-right">
                                    <span>综合评分：</span>
                                    <Rate disabled show-text allow-half v-model="valueCustom2">
                                        <span style="color: red">{{ valueCustom2 }}</span>
                                    </Rate>
                                </div>
                            </div>
                            <div style="flex:1;height: 7.2rem;margin-top:0.2rem;">
                                <div style="width: 100%; height: 100%" id="treatment-capability"></div>
                            </div>
                        </div>
                    </div>
                    <Timeline v-if="list.length>0&&activeItem">
                        <TimelineItem v-for="t in years" :key="t">
                            <p class="title" >{{t}}</p>
                            <Row class="content-row grey-regular1" v-for="(it,i) in list" v-show="showItem(it,t)" :key="i">
                                <Col :span="4">{{submitTime(it.submit_time)}}</Col>
                                <Col :span="6">{{it.symptom}}</Col>
                                <Col v-if="it.base_diagnose||it.complate_case_count" :span="6">{{it.base_diagnose||it.complate_case_count}}</Col>
                                <Col v-else :span="6">无</Col>
                                <Col :span="3">{{scores(it)}}</Col>
                                <Col :span="5" class="last" @click.native="viewReports(it)">【查看成绩报告】</Col>
                            </Row>
                        </TimelineItem>
                    </Timeline>
                    <div class="no-time" v-else-if="list.length==0&&activeItem">
                         <img class="no-record" src="../../../assets/case/no-record.png" />
                         <p>暂无{{menuList[activeItem].title}}</p>
                    </div>
                </div>
            </div>
        </div>
        <Page class="case-main-pages pages" v-if="list.length>0&&activeItem" :current="current" :total="total" :page-size="pageSize" @on-change="pageChange"></Page>
   </div>
</template>
<script>
import { postData } from '@/api/postData'
import see from '_c/SeeInfo.vue'
import seeMixin from '../../mixins/seeMixin'
import CaseHead from '_c/case-head.vue'
import practiceG from 'assets/case/practice-g.png'
import practiceB from 'assets/case/practice-b.png'
import taskG from 'assets/case/task-g.png'
import taskB from 'assets/case/task-b.png'
import examG from 'assets/case/exam-g.png'
import examB from 'assets/case/exam-b.png'
import { mapState } from 'vuex'
import echarts from 'echarts'
import ranking from './ranking'
export default {
    components: { see, CaseHead, ranking },
    mixins: [seeMixin],
    data(){
        return{
            hInfo: null,
            practiceInfo: null,
            examInfo: null,
            taskInfo: null,
            rankingShow: false,
            rankingTitle: '',
            rankingType: 0,
            valueCustom: 0,
            valueCustom2: 0,
            tableRowData: {},
            activeItem: 0,
            current: 1,
            total: null,
            pageSize: 12,
            practiceList: [],
            examList: [],
            list: [],
            taskList: [],
            patientData: {},
            caseCount: {},
            back: {name: 'home'},
            menuList: [
                { img: 'ability', title: '能力分析', active: true},
                { img: [practiceG, practiceB], title: '练习记录', active: false},
                { img: [examG, examB], title: '考试记录', active: false},
                { img: [taskG, taskB], title: '作业记录', active: false}
            ]
        }
    },
    watch: {
        USER_INFO(_new){
            this.patientData = {..._new,...this.caseCount}
        }
    },
    computed: {
        ...mapState(['USER_INFO']),
        isTime(){
            return this.examList.length>0||this.taskList.length>0||this.practiceList.length>0
        },
        isRank(){
            let d = JSON.parse(localStorage.getItem('USERINFO'))
            return +d.grade_id ? true : false
        },
        getAvgtime(){
            if(this.hInfo && this.hInfo.avg_time){
                let t = this.hInfo.avg_time
                if(t>60) return Number.parseInt(t/60) + '分钟' + Number.parseInt(t%60) + '秒'
                else return t + '秒'
            }else return '0秒'
        },
        studentInfo(){
            return JSON.parse(sessionStorage.getItem('STUDENRTABLEROWDATA'))
        },
        userId(){
            return JSON.parse(localStorage.getItem('USERINFO')).user_id
        },
        years(){
            let d = []
            if(this.list.length>0) this.list.forEach(t => d.push(t.submit_time.slice(0,4)))
            d = [...new Set(d)];
            return d
        },
        headTitle(){
            return this.activeItem === 1 ? '病例症状' : this.activeItem === 2 ? '考试标题' : this.activeItem === 3 ? '练习标题' : ''
        },
        headTitle2(){
            return this.activeItem === 1 ? '主要诊断' : (this.activeItem === 2 || this.activeItem === 3) ? '完成病例（次）' : ''
        },
        getTypeTitle(){
            return this.activeItem === 1 ? '练习' : this.activeItem === 2 ? '考试' : '作业'
        },
    },
    mounted(){
        this.getEcherts()
        this.getEcherts2()
    },
    methods: {
        getEcherts(){
            postData('/v1/user/getSystemChart', {user_id: +this.userId}).then((r) => {
                if(r.res_code == 1) { 
                    r.data.verb = r.data.composite_score
                    r.data.sysAbi = [
                        {
                            name: "系统性", 
                            score: r.data.systematic
                        },
                        {
                            name: "经济性", 
                            score: r.data.economic
                        },
                        {
                            name: "敏捷性", 
                            score: r.data.agile
                        },
                        {
                            name: "精准性", 
                            score: r.data.precise
                        },
                        {
                            name: "逻辑性", 
                            score: r.data.logic
                        }
                    ]
                    this.setEcherts1(r.data.sysAbi)
                    this.valueCustom = +r.data.verb
                }
            })
        },
        getEcherts2(){
            postData('/v1/user/getDiagnoseChart', {user_id: +this.userId}).then((r) => {
                if(r.res_code == 1) { 
                    r.data.verb = r.data.composite_score
                    r.data.dtAbi = [
                        {
                            name: "问诊", 
                            score: r.data.physical
                        },
                        {
                            name: "治疗", 
                            score: r.data.treatment
                        },
                        {
                            name: "诊断", 
                            score: r.data.diagnose
                        },
                        {
                            name: "辅检", 
                            score: r.data.assistant
                        },
                        {
                            name: "查体", 
                            score: r.data.inquire
                        }
                    ]
                    this.setEcherts2(r.data.dtAbi)
                    this.valueCustom2 = +r.data.verb
                }
            })
        },
        rankingClose(){
            this.rankingShow = false
        },
        toSee(){
            this.rankingTitle = this.activeItem == 1 ? '班级排名' : '综合排名'
            this.rankingShow = true
            this.rankingType = this.activeItem
        },
        setOptions(indicators, list){
            return {
                tooltip: {
                    trigger: 'axis',
                    padding: 15,
                    backgroundColor: '#595d70',
                    formatter: function ({value}) {
                        let str = ''
                        for (var i = 0; i < value.length; i++) {
                            str += `<div style='display: flex;justifyContent: flex-start;position: relative;'>
                            <span style='margin-right: 50px;'>${indicators[i].name}</span>
                            <br/><span style='position: absolute;right:0;'>${value[i]}</span></div>`;
                        }
                        return str
                    }
                },
                radar: {
                    name: {
                        formatter: function (value) {
                            return value&&value.split("-").join("\n") || value
                        },
                    },
                    splitNumber: 4,
                    indicator: indicators,
                    radius: 100,
                    center: ["50%", "50%"],
                    axisLine: {
                        lineStyle: {
                            color: 'rgba(64,152,255,0.20)',
                        },
                    },
                    splitLine : {
                        show : true,
                        lineStyle : {
                            width : 1,
                            color : 'rgba(64,152,255,0.20)', // 设置网格的颜色
                        },
                    },
                    splitArea : {
                        areaStyle:{
                            color:['#fff','#f7faff']
                        }
                    }
                },
                symbolSize: 0,
                textStyle:{
                    fontSize: 10,
                    color: '#ADB2CD',
                },
                series: [
                    {
                        avoidLabelOverlap: false,
                        type: 'radar',
                        tooltip: {
                            trigger: 'item',
                        },
                        itemStyle: { normal: {areaStyle: {type: 'default'}}},
                        data: [
                            {
                                value: list,
                                itemStyle: {
                                    normal: {
                                        color: 'rgba(35,158,255,0.5)'
                                    },
                                },
                            },
                        ]
                    },
                ]
            };
        },
        handleDate(d){
            let indicators = [], list = []
            d.map((t) => {
                // 线下课程安-排合理性
                indicators.push({ name: t.name, max: 100 })
                list.push(t.score)
            }) 
            return {indicators, list}
        },
        setEcherts1(d){
            let myChart = echarts.init(document.getElementById('system-capability'));
            let {indicators, list} = this.handleDate(d)
            myChart.setOption(this.setOptions(indicators, list));
        },
        setEcherts2(d){
            let myChart = echarts.init(document.getElementById('treatment-capability'));
            let {indicators, list} = this.handleDate(d)
            myChart.setOption(this.setOptions(indicators, list));
        },
        submitTime(time){
            return time.slice(5)
        },
        scores(t){
            return t.score_state&&t.score!='-' ? t.score > 0 ? t.score  : 0  + '分' : '未评分'
        },
        showItem(it,t){
            return it.submit_time.slice(0,4) === t
        },
        menuMouse(i,bool){
            if(i===this.activeItem) this.menuList[i].active = true
            else this.menuList[i].active = bool
        },
        viewReports(t){
            // type 1--练习 2--考试 3--作业
            // state 1--查看 2--评分
            // back 返回的url
            let id = JSON.parse(localStorage.getItem('USERINFO')).user_id
            let d = this.activeItem == 1 ? { case_id: t.case_id, id: t.id, do_state: 1 } : this.activeItem == 2 ? {room_id: t.room_id, id} : this.activeItem == 3 ? {homework_id: t.homework_id, id} : ''
            this.$router.replace({ query: {exam_state: 2, score_state: t.score_state, id: t.id, ...d, type: this.activeItem, state: 1, score: t.score, back: 'personal-center'}, name: "view-reports"})
        },
        getHeadData(){
            let loadingInstance = this.$LoadingY({message: "加载中，请稍后", show: true})
            postData('/v1/user/getUserCaseCount').then((res) => {
                if(res.res_code==1) {
                    let d = JSON.parse(localStorage.getItem('USERINFO'))
                    // this.patientData = {...this.patientData,...res.data}
                    res.data.count = res.data.complete_case_count
                    postData('/v1/user/getUserInfo',{user_id: +d.user_id}).then((r) => {
                        if(res.res_code==1) {
                            r.data.id = r.data.user_id
                            let da = r.data
                            da.student_type = da.student_type ? da.student_type : '未知'
                            this.patientData = {...da,...res.data, user_id: +d.user_id}
                            if(loadingInstance) loadingInstance.close()
                        }
                    })
                }
            })
        },
        menuCli(k,bool){
            this.activeItem = k
            console.log(this.practiceList);
            this.list = k === 1 ? this.practiceList : k === 2 ? this.examList : k == 3 ? this.taskList : []
            this.menuList.map((t,i) => {
                t.active = false
                if(i === k) t.active = bool
            })
            if(k) this.hInfo = k == 1 ? this.practiceInfo : k == 2 ? this.examInfo : this.taskInfo
        },
        pageChange(val){
            this.current = val
            if(this.activeItem === 1){
                this.getList('/v1/user/getUserExerciseList','practiceList')
                this.getExerciseBaseInfo('/v1/user/getUserExerciseList', 'practiceInfo')
            }else if(this.activeItem === 2){
                 this.getList('/v1/user/getUserExamList','examList')
                 this.getExerciseBaseInfo('/v1/user/getUserExamList', 'examInfo')
            }else{
                this.getList('/v1/user/getUserHomeworkList','taskList')
                 this.getExerciseBaseInfo('/v1/user/getUserHomeworkList', 'taskInfo')
            }
        },
        seePatientInfo(){
            this.tableRowData = this.USER_INFO
            this.detailShow = true
        },
        getExerciseBaseInfo(url, field){
            let d = JSON.parse(localStorage.getItem('USERINFO'))
            postData(url, {user_id: +d.user_id,grade_id: +d.grade_id,page_num: this.current,page_size: this.pageSize}).then(r => {
                r.data.avg_time = r.data.avg_accumulated_time
                r.data.in_grade_sort_num = r.data.rank
                r.data.r_count = r.data.count
                if(r.res_code == 1) this[field] = r.data
            })
        },
        getList(url, field){
            let d = {
                page_num: this.current,
                page_size: this.pageSize
            }
            postData(url, d).then((res) => {
                if(res.res_code==1) {
                    if(res.data&&res.data.list.length>0){
                        this.total = res.data.total_count
                        res.data.list.forEach(element => {
                            element.base_diagnose = element.diagnose_name
                            element.score_state = 1
                            if (element.title) {
                                element.symptom = element.title
                            }
                            if (!element.submit_time) {
                                element.submit_time = "-"
                            }
                        });
                        let d = this.$config.setDataInit(res.data.list)
                        this[field] = d
                        this.list = d
                    }
                }
            })
        }
    },
    created(){
        new Promise((resolve,reject) => {
            this.getHeadData()
            resolve()
        }).then(() => {
            this.getList('/v1/user/getUserExerciseList','practiceList')
            this.getExerciseBaseInfo('/v1/user/getUserExerciseList', 'practiceInfo')
            return true
        }).then(() => {
            this.getList('/v1/user/getUserExamList','examList')
            this.getExerciseBaseInfo('/v1/user/getUserExamList', 'examInfo')
            return true
        }).then(() => {
            this.getList('/v1/user/getUserHomeworkList','taskList')
            this.getExerciseBaseInfo('/v1/user/getUserHomeworkList', 'taskInfo')
            return true
        })
    },
    // mounted(){
    //     new Promise((resolve,reject) => {
    //         this.getHeadData()
    //         resolve()
    //     }).then(() => {
    //         this.getList('/v1/user/getUserExerciseList','practiceList')
    //         this.getExerciseBaseInfo('/v1/user/getUserExerciseList', 'practiceInfo')
    //         return true
    //     }).then(() => {
    //         this.getList('/v1/user/getUserExamList','examList')
    //         this.getExerciseBaseInfo('/v1/user/getUserExamList', 'examInfo')
    //         return true
    //     }).then(() => {
    //         this.getList('/v1/user/getUserHomeworkList','taskList')
    //         this.getExerciseBaseInfo('/v1/user/getUserHomeworkList', 'taskInfo')
    //         return true
    //     })
    //     console.log(this.total)
    // }
}
</script>
<style lang="less" scoped>
.left{
    text-align: center;
    font-family: PingFangSC-Regular;
    font-size: 0.36rem;
    color: #4098FF;
    letter-spacing: 0.021rem;
    text-align: center;
}
.statistics-view{
    display: flex;
    margin-left: 6.34rem;
    height: 0.8rem;
    font-size: 0.32rem;
    align-items: center;
    .s-item{
        margin-left: 0.8rem;
    }
    .see-item{
        margin-left: 0.4rem;
        color: #4098FF
    }
}
.abil{
    display: flex;
    .ab-left{
       border-right: 1px solid #f0f0f7
    }
    .ab-item{
        width: 50%;
        height: 8rem;
        padding: 0 0.6rem;
        .ab-head{
            height: 0.6rem;
            display: flex;
            align-items: center;
            position: relative;
            .tit{
                font-size: .32rem;
                margin-right: .05rem;
            }
            .ab-right{
                position: absolute;
                right: 0;
            }
        }
    }
}
.case{
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: relative;
    background-color: #fff !important;
    .case-main-pers-record{
        overflow: hidden;
        position: relative;
        top: -0.66rem;
        .case-table-head{
            margin-left: 6.34rem;
            height: 1.18rem;
            line-height: 1.18rem;
            font-family: PingFangSC-Medium;
            font-size: 0.36rem;
            color: #9397AD;
            letter-spacing: 0.021rem;
            .last{
                text-align: center;
            }
        }
        .hr{
           width: calc(100% - 5.86rem);
           margin-left: 5.86rem;
           height: 0.02rem;
           border: none;
           border-top: 0.02rem solid #F0F0F7;
        }
        .content{
            display: flex;
            width: 100%;
            height: calc(100% - 1.2rem);
            .case-menu{
                width: 5.86rem;
                height: 2.88rem;
                display: flex;
                flex-direction: column;
                padding: 0 0.93rem;
                .menu-active{
                    background: #f0faff;
                    color: #4098FF;
                }
                &-item{
                    width: 100%;
                    height: 0.96rem;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: PingFangSC-Regular;
                    font-size: 0.32rem;
                    color: #474C63;
                    position: relative;
                    cursor: pointer;
                    .item-active{
                        width: 0.08rem;
                        height: 0.96rem;
                        background: #4098FF;
                        position: absolute;
                        left: 0;
                        border-radius: 0.1rem;
                    }
                    .menu-item-img{
                        position: relative;
                        left: -.8rem;
                    }
                    .menu-item-img0{
                        width: 0.34rem;
                    }
                    .menu-item-img1{
                        width: 0.34rem;
                    }
                    .menu-item-img2{
                        width: 0.42rem;
                    }
                    .menu-item-img3{
                        width: 0.3rem;
                    }
                    span{
                        position: absolute;
                        left: 1.6rem;
                    }
                }
            }
            .content-main{
                flex: 1;
                height: 100%;
                overflow: hidden;
                overflow-y: auto;
                .no-time{
                    width: inherit;
                    margin-top: 2rem;
                    text-align: center;
                    .no-record{
                        width: 4.34rem;
                        height: 4.8rem;
                    }
                    p{
                       font-family: PingFangSC-Regular;
                        font-size: 0.4rem;
                        color: #9397AD;
                        letter-spacing: 0.0334rem;
                        text-align: center;
                    }
                }
                .title{
                    text-align: left;
                    font-family: PingFangSC-Regular;
                    font-size: 0.4rem;
                    color: #9397AD;
                    letter-spacing: 0.02rem;
                    margin-bottom: 0.4rem;
                }
                .content-row{
                    width: 100%;
                    margin-bottom: 0.6rem;
                    .last{
                        .left;
                        cursor: pointer;
                    }
                }
            }
        }
    }
}
/deep/ .ivu-timeline-item:last-child .ivu-timeline-item-tail{
    display: block;
}
/deep/ .ivu-timeline-item-head{
    width: 0.16rem;
    height: 0.16rem;
    background: #9397AD;
    border:none;
}
/deep/ .ivu-timeline-item-tail{
    left: 0.08rem;
}
/deep/ .ivu-timeline-item-tail{
    border-left: 0.02rem solid #9397AD;
}
/deep/ .ivu-timeline-item-content{
    top: -0.2rem;
    flex-direction: column;
    padding: 0.02rem 0.02rem 0.1rem 0.48rem !important;
}
/deep/ .ivu-col{
    text-align: left;
}
.pages{
    position: absolute;
    right: 0;
    left: 0;
    bottom: 0.2rem;
    margin: auto;

}
</style>


