<template>
    <div class="modalquery">
        <Modal v-model="model" width="560">
            <p slot="header" style="color:#333333;text-align:center;font-size: 16px;">
                <span>查看结果</span>
            </p>
            <div class="modalquery_main">
                <div class="modalquery_main_top">
                    <div style="margin-left: auto;" class="query_single">
                        <img :src="point" alt="">
                        <p>得分项</p>
                    </div>
                    <div class="query_single">
                        <img :src="nopoint" alt="">
                        <p>未得分</p>
                    </div>
                    <div class="query_single">
                        <img :src="error" alt="">
                        <p>扣分项</p>
                    </div>
                </div>
                <div class="modalquery_main_middle">
                    <div class="query_title">
                        <img :src="point" alt="">
                        <p><span v-if="querywindata.type == 1">【主要诊断】</span><span v-else-if="querywindata.type == 2">【次要诊断】</span><span v-else-if="querywindata.type == 3">【鉴别诊断】</span>{{querywindata.name}}</p>
                    </div>
                    <div class="query_list">
                        <p class="query_list_title">支持依据：</p>
                        <div >
                            <div class="query_list_single" v-for="(item, index) in queryList" :key="index+'a'" v-show="item.type == 1">
                                <img v-if="item.state" :src="point" alt="">
                                <img v-else :src="error" alt="">
                                <p><span>【问诊】</span>{{item.title}}</p>
                            </div>
                            <div v-show="showanswer && userNoSelct1.length" class="no_select">
                                <p class="title">未添加的依据：</p>
                                <p v-for="(item, index) in userNoSelct1" :key="index+'z'" class="no_select_single">【问诊】{{item.title}}</p>
                            </div>
                            <div class="query_list_single" v-for="(item, index) in queryList" :key="index+'b'" v-show="item.type == 2">
                                <img v-if="item.state" :src="point" alt="">
                                <img v-else :src="error" alt="">
                                <p><span>【查体】</span>{{item.title}}</p>
                            </div>
                            <div v-show="showanswer && userNoSelct2.length" class="no_select">
                                <p class="title">未添加的依据：</p>
                                <p v-for="(item, index) in userNoSelct2" :key="index+'y'" class="no_select_single">【查体】{{item.title}}</p>
                            </div>
                            <div class="query_list_single" v-for="(item, index) in queryList" :key="index+'c'" v-show="item.type == 3">
                                <img v-if="item.state" :src="point" alt="">
                                <img v-else :src="error" alt="">
                                <p><span>【辅检】</span>{{item.title}}</p>
                            </div>
                            <div v-show="showanswer && userNoSelct3.length" class="no_select">
                                <p class="title">未添加的依据：</p>
                                <p v-for="(item, index) in userNoSelct3" :key="index+'y'" class="no_select_single">【辅检】{{item.title}}</p>
                            </div>
                        </div>
                    </div>
                    <div class="query_end">
                        <p>解析：{{explain}}</p>
                    </div>
                </div>
            </div>
            <div slot="footer">
                <div @click="showAnswer()" class="foot_btn">
                    <p>{{btnName}}</p>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script>
    import point from "assets/images/tableft/point.png";
    import nopoint from "assets/images/tableft/nopoint.png";
    import error from "assets/images/tableft/error.png";
    import { getData } from "@/api/data";
    import { postData } from '@/api/postData';
    export default {
        name: 'showModalQuery',
        data() {
            return {
                model:false,
                point,
                nopoint,
                error,
                queryList:[],
                querywindata:{},
                queryRightList:[],
                answerList:[],
                showanswer:false,
                userNoSelct1:[],
                userNoSelct2:[],
                userNoSelct3:[],
                btnName:"查看答案",
                explain:'',
            }
        },
        methods: {
            showModals(){
                this.queryList = []
                this.querywindata = this.$parent.querywindate
                console.log(this.$parent.querywindate)
                console.log('querydata')
                let plist = []
                postData('/v1/exercise/getQuasiDiagnoseList').then((res) => {
                    res.data.forEach(element => {
                        if (element.case_element_id == this.$parent.querywindate.id) {
                            this.querywindata.content = element
                        }
                    });
                    this.explain = this.querywindata.content.explain
                    this.querywindata.content.basis.forEach(element => {
                        element.testtype = element.type
                        plist.push(element)
                    });
                    this.queryRightList = plist
                    this.queryList = plist
                    // console.log(this.$parent.querywindate);
                })
                // getData('train/getAnalysis2').then(res => {
                //     if (res.res_code == 1) {
                //         let adds = []
                //         res.data.forEach(element => {
                //             if (element.diagnose_type == 'basis') {
                //                 element.content = JSON.parse(element.content)
                //                 element.endtype = false
                //                 adds.push(element)
                //             }
                //         });
                //         console.log(adds, this.queryRightList);
                //         if (adds.length >= this.queryRightList.length) {
                //             for (let i = 0; i < adds.length; i++) {
                //                 for (let p = 0; p < this.queryRightList.length; p++) {
                //                     if (adds[i].type == this.queryRightList[p].testtype) {
                //                         if (this.queryRightList[p].testtype == 1) {
                //                             if (this.queryRightList[p].source_name_part_1 == adds[i].content.question_index) {
                //                                 adds[i].endtype = true
                //                             }
                //                         }else if(this.queryRightList[p].testtype == 2){
                //                             if (this.queryRightList[p].source_id_part_1 == adds[i].content.result[0].id) {
                //                                 adds[i].endtype = true
                //                             }
                //                         }else if(this.queryRightList[p].testtype == 3){
                //                             if (this.queryRightList[p].source_id_part_1 == adds[i].content.caer_id) {
                //                                 adds[i].endtype = true
                //                             }
                //                         }
                //                     }
                //                 }
                //             }
                //         } else {
                //             for (let i = 0; i < this.queryRightList.length; i++) {
                //                 for (let p = 0; p < adds.length; p++) {
                //                     if (adds[p].type == this.queryRightList[i].testtype) {
                //                         if (this.queryRightList[i].testtype == 1) {
                //                             if (this.queryRightList[i].source_name_part_1 == adds[p].content.id) {
                //                                 adds[i].endtype = true
                //                             }
                //                         }else if(this.queryRightList[i].testtype == 2){
                //                             if (this.queryRightList[i].source_id_part_1 == adds[p].content.result[0].id) {
                //                                 adds[i].endtype = true
                //                             }
                //                         }else if(this.queryRightList[i].testtype == 3){
                //                             if (this.queryRightList[i].source_id_part_1 == adds[p].content.caer_id) {
                //                                 adds[i].endtype = true
                //                             }
                //                         }
                //                     }
                //                 }
                //             }
                //         }
                //         this.queryList = adds
                //     } else {
                //         console.log(res);
                //     }
                // })
                this.model = !this.model
            },
            showAnswer(){
                if (this.showanswer) {
                    this.showanswer = false
                    this.answerList = []
                    this.userNoSelct1 = []
                    this.userNoSelct2 = []
                    this.userNoSelct3 = []
                    this.btnName = "查看答案"
                } else {
                    postData("/v1/exercise/getQuasiDiagnoseMissBasis",{quasi_diagnose_id:this.querywindata.content.id}).then(res => {
                        if (res.res_code == 1) {
                            res.data.assistant.forEach(element => {
                                this.userNoSelct3.push(element)
                            });
                            res.data.inquire.forEach(element => {
                                this.userNoSelct2.push(element)
                            });
                            res.data.physical.forEach(element => {
                                this.userNoSelct1.push(element)
                            });
                            // this.answerList = res.data.answer
                            // let userRightAnswerList = []
                            // this.queryList.forEach(element => {
                            //     if (element.endtype) {
                            //         userRightAnswerList.push(element)  
                            //     }
                            // });
                            // // console.log(userRightAnswerList,this.answerList);
                            // if (this.queryList.length) {
                            //     if (userRightAnswerList.length) {
                            //         for (let i = 0; i < this.answerList.length; i++) {
                            //            for (let p = 0; p < userRightAnswerList.length; p++) {
                            //                if (userRightAnswerList[p].type == 1) {
                            //                    if (userRightAnswerList[p].content.question_index == this.answerList[i].detail.question_index) {
                            //                        this.answerList.splice(i,1)
                            //                    }
                            //                }else if(userRightAnswerList[p].type == 2){
                            //                    if (userRightAnswerList[p].content.result[0].id == this.answerList[i].detail.id) {
                            //                        this.answerList.splice(i,1)
                            //                    }
                            //                }else if(userRightAnswerList[p].type == 3){
                            //                    if (userRightAnswerList[p].content.caer_id == this.answerList[i].detail.id) {
                            //                        this.answerList.splice(i,1)
                            //                    }
                            //                }
                            //            } 
                            //         }
                            //         this.answerList.forEach(element => {
                            //             element.content = element.detail
                            //             if (element.source_type == 'HistoryTaking') {
                            //                 this.userNoSelct1.push(element)
                            //             }else if(element.source_type == 'ExaminationReportAssistantExamination' || element.source_type == 'ImageDataAssistantExamination'){
                            //                 this.userNoSelct3.push(element)
                            //             }else if(element.source_type == 'ToolPhysicalExamination'){
                            //                 this.userNoSelct2.push(element)
                            //             }
                            //         });
                            //     } else {
                            //         this.answerList.forEach(element => {
                            //             element.content = element.detail
                            //             if (element.source_type == 'HistoryTaking') {
                            //                 this.userNoSelct1.push(element)
                            //             }else if(element.source_type == 'ExaminationReportAssistantExamination' || element.source_type == 'ImageDataAssistantExamination'){
                            //                 this.userNoSelct3.push(element)
                            //             }else if(element.source_type == 'ToolPhysicalExamination'){
                            //                 this.userNoSelct2.push(element)
                            //             }
                            //         });
                            //     }
                            // }else{
                            //     this.answerList.forEach(element => {
                            //         element.content = element.detail
                            //         if (element.source_type == 'HistoryTaking') {
                            //             this.userNoSelct1.push(element)
                            //         }else if(element.source_type == 'ExaminationReportAssistantExamination' || element.source_type == 'ImageDataAssistantExamination'){
                            //             this.userNoSelct3.push(element)
                            //         }else if(element.source_type == 'ToolPhysicalExamination'){
                            //             this.userNoSelct2.push(element)
                            //         }
                            //     });
                            // }
                            // console.log(this.answerList,userRightAnswerList);
                        } else {
                            console.log(res);
                        }
                    })
                    this.btnName = "收起答案"
                    this.showanswer = true
                }
            }
        }
    }
</script>

<style lang="less" scoped>
   .modalquery_main{
        .modalquery_main_top{
            display: flex;
            align-items: center;
            margin-left: auto;
            .query_single{
                display: flex;
                align-items: center;
                img{
                    width: 14px;
                    height: 14px;
                    margin-left: 10px;
                    margin-right: 5px;
                }
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 12px;
                    color: #333333;
                    letter-spacing: 0;
                    text-align: center;
                }
            }
        }
        .modalquery_main_middle{
            .query_title{
                display: flex;
                align-items: center;
                margin-left: 10px;
                img{
                    width: 18px;
                    height: 18px;
                    margin-right: 10px;
                }
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 18px;
                    color: #333333;
                    letter-spacing: 0;
                }
            }
            .query_list{
                margin-left: 10px;
                margin-top: 15px;
                .query_list_title{
                    font-family: PingFangSC-Medium;
                    font-size: 14px;
                    color: #4098FF;
                    letter-spacing: 0;
                    margin-bottom: 12px;
                }
                .query_list_single{
                    display: flex;
                    align-items: center;
                    margin-top: 10px;
                    img{
                        width: 14px;
                        height: 14px;
                        margin-right: 8px;
                    }
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 14px;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: justify;
                    }
                }
                .no_select{
                    width: 100%;
                    background: #FAEEE5;
                    border-radius: 2px;
                    border-radius: 2px;
                    margin-top: 10px;
                    margin-bottom: 10px;
                    padding-bottom: 10px;
                    .title{
                        font-family: PingFangSC-Medium;
                        font-size: 14px;
                        color: #D05F00;
                        letter-spacing: 0;
                        padding-left: 10px;
                        padding-top: 10px;
                    }
                    .no_select_single{
                        font-family: PingFangSC-Regular;
                        font-size: 14px;
                        color: #D05F00;
                        letter-spacing: 0;
                        text-align: justify;
                        margin-top: 10px;
                        margin-left: 10px;
                        margin-right: 10px;
                    }
                }
            }
            .query_end{
                background: #F4F9FF;
                border-radius: 2px;
                border-radius: 2px;
                margin-top: 20px;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    color: #004CA6;
                    letter-spacing: 0;
                    text-align: justify;
                    line-height: 28px;
                    padding: 15px;
                }
            }
        }
    }
    .foot_btn{
        width: 100px;
        height: 26px;
        background: #FFFFFF;
        border: 1px solid #333333;
        border-radius: 2px;
        border-radius: 2px;
        cursor: pointer;
        margin-left: auto;
        p{
            font-family: PingFangSC-Regular;
            font-size: 14px;
            color: #333333;
            letter-spacing: 0;
            text-align: center;
            line-height: 26px;
        }
    }
    /deep/.ivu-modal-body{
        padding-left: 20px;
        padding-right: 20px;
        padding-top: 11.5px;
    }
</style>