<template>
    <Row class="case" :style="selMinStyl" :gutter="10">
        <div class="case-col" style="width: 40%;">
            <div class="case-main">
                <ScoringRules :type="type"/>
            </div>
        </div>
        <div class="case-col2" style="width: 60%;">
            <div class="case-main-select">
                <div class="case-sel-title">
                    <span class="patient-division-text">{{examItem.title}}</span>
                    <span  class="list-num">（{{showHint()}})</span>
<!--                    <span v-else class="list-num">完成下列病例</span>-->
                    <span class="case-sel-time" v-if="isTime">  距结束：
                      <span class="case-sel-time-color" v-text="hour < 10 ? '0' + hour : hour"></span>:
                      <span class="case-sel-time-color" v-text="minute < 10 ? '0' + minute : minute"></span>:
                      <span class="case-sel-time-color" v-text="second < 10 ? '0' + second : second"></span>
                  </span>
                </div>
                <div class="case-sel-content" :style="selContentStyl">
                    <SelectCase :type="type"/>
                </div>
                <div class="case-main-btn">
                    <button class="btn" @click="endCase">提交</button>
                </div>
            </div>
        </div>
    </Row>
</template>
<script>
    import SelectCase from './select-case/index';
    import ScoringRules from './scoring-rules';
    import {mapState} from 'vuex';
    import {postData} from '@/api/postData'
    export default {
        components: {SelectCase, ScoringRules},
        data() {
            return {
                selContentStyl: {},
                hour: 0,
                minute: 0,
                examMethod: ['完成所有病例', '随机完成1个病例', '考生自主选择病例'],
                second: 0,
                submittedList: [],
                selMinStyl: {},
                type: null
            }
        },
        created() {
            this.inits(this.$route)
        },
        computed: {
            ...mapState(['SECREEN_HEIGTH']),
            isTime() {
                return this.$route.name == 'exam-case'
            },
            examItem() {
                return JSON.parse(localStorage.getItem('CASEITEM'))
            }
        },
        watch: {
            SECREEN_HEIGTH(_new) {
                this.setHei(_new)
            },
            $route(_new) {
                this.inits(_new)
                this.setHei(this.SECREEN_HEIGTH);
            },
        },
        methods: {
            showHint() {
                let index = this.examItem.methods
                return index == 1 ? '请完成下列所有病例' : index == 2 ? '请完成下列病例' : `共${this.examItem.case_count}个病例，自主完成${this.examItem.min_count}个病例`
            },
            inits(v) {
                if (v.name === 'exam-case') this.type = true
                else if (v.name === 'task-case') this.type = false
            },
            setHei(_new) {
                let n = _new < 742 ? 709 : _new
                this.selContentStyl = {'height': (n - 228) + 'px'}
                this.selMinStyl = {'height': n + 'px'}
            },
            isSubmit() {
                let not = []
                if (this.submittedList && this.submittedList.length > 0) {
                    this.submittedList.forEach((t) => {
                        if (t.state != 2) not.push(t)
                    })
                }
                let type = this.examItem.methods
                if (type == 1) {
                    if (not.length != 0) this.$Message.success('请完成所有病例');
                    return not.length == 0 ? true : false
                } else if (type == 2) {
                    if ((not.length + 1) == this.submittedList.length) return true
                    else {
                        this.$Message.success('请随机完成1个病例');
                        return false
                    }
                } else if (type == 3) {
                    if ((this.submittedList.length - not.length) >= this.examItem.min_count) return true
                    else {
                        this.$Message.success(`请完成规定数量病例`);
                        return false
                    }
                } else return false
            },
            endCase() {
                let url = this.type ? 'exam/endExam' : 'homework/endHomework'
                let d = this.type ? {room_id: +this.$route.query.id} : {homework_id: +this.$route.query.id}
                if (this.isSubmit()) {
                    postData(url, d).then((res) => {
                        if (res) {
                            localStorage.setItem('EXERCIENDSESCORE', res.data.score)
                            localStorage.setItem('ENDTIME', res.data.duration)
                            this.$Message.success(res.msg);
                            let path = this.type ? '/end-exam' : '/end-task'
                            this.$router.replace({path})
                            //  this.$router.push({name: 'home'})
                            localStorage.removeItem('CASEITEM')
                        }
                    })
                }
            },
            setDateTime() {
                if (localStorage.getItem('CASEITEM')) {
                    var times = Number(JSON.parse(localStorage.getItem('CASEITEM')).duration) * 60
                    var dateTime = parseInt(new Date(JSON.parse(localStorage.getItem('CASEITEM')).dateTime) / 1000)
                    var dateNew = parseInt(new Date() / 1000)
                    var intervalTime = dateTime + times - dateNew
                    if (intervalTime > 0) {
                        this.second = intervalTime % 60
                        this.minute = parseInt(intervalTime / 60) % 60
                        this.hour = parseInt(intervalTime / 3600) % 24
                        this.countTime()
                    }
                }
            },
            countTime() {
                setInterval(() => {
                    if (this.hour == 0 && this.minute == 0 && this.second == 0) {

                    } else {
                        if (this.second == 0) {
                            this.second = 59
                            if (this.minute == 0) {
                                this.minute = 59
                                this.hour--
                            } else this.minute--
                        } else this.second--
                    }
                }, 1000)
            }
        },
        mounted() {
            this.$forceUpdate()
            this.setHei(this.SECREEN_HEIGTH);
            this.setDateTime()
            $ExamList.$on('ExamList', (d) => {
                this.submittedList = d
            })
        }
    }
</script>
<style scoped lang="less">
    @import './index.less';

    .patient-division-text {
        flex: 2;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
    }
</style>
