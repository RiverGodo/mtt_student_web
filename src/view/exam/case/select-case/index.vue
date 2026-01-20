<template>
    <div class="sel-card" v-if="list && list.length>0">
        <Card class="case-card" v-for="(it,index) in list" :key="index">
            <div class="sel-card-case-main">
                <img class="case-img" :src="it.patient_head_portrait_url">
                <div class="sel-card-case-content">
                    <div class="content-title">
                        {{it.patient_division}}
                        <div class="card-type" :class="'card-case'+it.degree">{{degree(it.degree)}}</div>
                        <div class="card-case-t" v-if="it.state == 2">
                            <img class="card-case-t-img" src="../../../../../static/exam-icon/times.png"/>
                            <span class="card-case-time">用时<span v-html="getCaseTime(it)"></span></span>
                        </div>
                    </div>
                    <p class="case-text case-text-2">{{it.symptom}}</p>
                    <p class="case-text">{{it.patient_name}} | {{it.sex}} | {{it.patient_age}}</p>
                    <Button class="sel-card-case-btn" :disabled="it.state == 2 ? true : false" @click="startCase(it)"
                            :class="'case-btn-state'+it.state">{{it.btn_text}}
                    </button>
                </div>
            </div>
        </Card>
    </div>
</template>
<script>
    import {getData} from '@/api/data'
    import {postData} from '@/api/postData'
    import types from '@/types'

    export default {
        props: {
            type: types.PropsBoolean(),
        },
        data() {
            return {
                list: [],
                title: '',
                listUrl: '',
                submittedList: null,
            }
        },
        watch: {
            type(_new) {
                this.setPageInit(_new)
            }
        },
        computed: {
            examItem(){
                return JSON.parse(localStorage.getItem('CASEITEM'))
            }
        },
        created() {
            new Promise((resolve, reject) => {
                this.setPageInit(this.type)
                resolve()
            }).then(() => {
                this.getList()
            })
            $ExamList.$on('ExamList',(d) => {
                this.submittedList = d
            })
        },
        methods: {
            setPageInit(type) {
                this.title = type ? '考试' : '作业'
                this.listUrl = type ? 'exam/getExamCases' : 'homework/getHWCases'
            },
            addZero(t) {
                return t >= 0 ? `<span style="color: #4098FF">${this.$config.addZero(t)}</span>` : '';
            },
            getCaseTime(it) {
                if (it.cha) {
                    let s = parseInt((it.cha / 1000) % 60)
                    let m = parseInt((it.cha / 60000) % 60)
                    let h = parseInt((it.cha / 3600000) % 24)
                    return `${this.addZero(h)}时${this.addZero(m)}分${this.addZero(s)}秒`
                }
                return ''
            },
            startCase(it, type) {
                let not = []
                if(this.submittedList&&this.submittedList.length>0){
                    this.submittedList.forEach((t) => {
                        if(t.state != 2) not.push(t)
                    })
                }
                if(this.examItem.methods == 3 && this.examItem.min_count == (this.submittedList.length - not.length)){
                    let hint = this.$route.path == '/task-case' ? '作业' : '考试'
                    this.$Message.info(`已完成规定病例数量，请提交该${hint}`)
                }else{
                    let url = it.state && it.state === 1 ? 'continueTrain' : 'startTrain'
                    // if (url === 'startTrain') localStorage.setItem("USETIMES", new Date().getTime())
                    let id = this.type ? {room_id: it.room_id} : {homework_id: it.homework_id}
                    let d = {case_id: it.id, ...id}
                    d.type = this.type ? 1 : 2 // 1 考试 2 作业
                    postData(`train/${url}`, d).then((res) => {
                        if (res) {
                            let _u = 'interrogation';
                            /* 继续 */
                            if (it.state === 1) {
                                _u = this.$config.nextStep(res.data[0].operate_state)
                                let da = res.data[0].create_time
                                let time = new Date(da).getTime()
                                // localStorage.setItem("USETIMES", time)
                                // this.setStartTime()
                                this.$router.replace({path: `/${this.type ? 'exam' : 'task'}/${it.id}/${_u}`})
                                localStorage.setItem('NineStrokesType', d.type)
                                localStorage.setItem('InterrogationName', JSON.stringify(it))
                            }else if (url === 'startTrain') this.setStartTime().then(() => {
                                this.$router.replace({path: `/${this.type ? 'exam' : 'task'}/${it.id}/${_u}`})
                                localStorage.setItem('NineStrokesType', d.type)
                                localStorage.setItem('InterrogationName', JSON.stringify(it))
                            })
                        }
                    })
                }
            },
            setStartTime() {
                let data = {
                    node_time: String(parseInt(new Date().getTime())),
                    node_state: 1,
                    accumulated_time: 0
                }
                return postData('train/setNode', data).then(res => {
                    return res.res_code
                })
            },
            degree(i) {
                return i == 1 ? '简单' : i == 2 ? '适中' : '困难'
            },
            getTime(d) {
                let t1 = d.slice(0, 2);
                let t2 = d.slice(3, 5);
                return t1 + '月' + t2 + '日'
            },
            getList() {
                let d = this.type ? {room_id: +this.$route.query.id} : {homework_id: +this.$route.query.id}
                postData(this.listUrl, d).then((res) => {
                    if (res) {
                        let d = res.data;
                        if (d.length) {
                            d.map((it) => {
                                // it.time = this.getTime(it.end_time.slice(5)) + '-' + this.getTime(it.start_time.slice(5))
                                it.btn_text = it.state === 2 ? "已提交" : it.state === 1 ? "继续" : '接诊'
                                it.sex = it.patient_gender == 'Male' ? '男' : '女'
                            })
                        }
                        $ExamList.$emit('ExamList', d)
                        this.$nextTick((res) => {
                            this.list = d
                        })
                    }
                })
            }
        }
    }
</script>
<style scoped lang="less">
    @import './index.less';

    @media screen and (max-width: 28.82rem) {
        .sel-card {
            /*margin-left: 10%;*/

            .case-card {
                height: 5.5rem;
                margin-top: 0.6rem;
                width: 80%;
            }
        }
    }
</style>
