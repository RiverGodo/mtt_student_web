<template>
    <div class="right2">
        <div class="right2_main">
            <div class="right2_main_list">
                <div class="right2_main_list_title">
                    <div class="title_left">
                        <p class="title_single">名称</p>
                    </div>
                    <div class="title_right">
                        <p v-show="routerType == 2" style="width: 60px;text-align:center;" class="title_single">费用(元)</p>
                        <p v-show="routerType == 3" style="width: 60px;text-align:center;" class="title_single">结果</p>
                        <p class="title_single">操作</p>
                        <p class="title_single">提示</p>
                    </div>
                </div>
                <div v-for="(item, index) in rightList" :key="index" class="right2_main_list_main">
                    <div class="title_main_left">
                        <p v-if="routerType == 4" class="title_main_left_single"><span>【{{item.usetypename}}】</span>{{item.name}}</p>
                        <p v-else class="title_main_left_single">{{item.name}}</p>
                    </div>
                    <div class="title_main_right">
                        <p v-if="routerType == 2" class="title_main_right_single">{{item.cost}}</p>
                        <p v-if="routerType == 3 && item.type" class="title_main_right_single">{{textType(item.type)}}</p>
                        <div v-if="routerType == 3">
                            <div v-if="item.type" @click="showModalWind(item)" style="border: 1px solid #9397AD;" class="title_main_right_block">
                                <p style="color: #9397AD;">查看结果</p>
                            </div>
                            <div v-else @click="handlePerform(item)" class="title_main_right_block">
                                <p>选择</p>
                            </div>
                        </div>
                        <div v-else>
                            <div v-if="item.state != 1" @click="handlePerform(item)" class="title_main_right_block">
                                <p>执行</p>
                            </div>
                            <div v-else @click="showModalWind(item)" style="border: 1px solid #9397AD;" class="title_main_right_block">
                                <p style="color: #9397AD;">查看结果</p>
                            </div>
                        </div>
                        <div style="height:22px" v-if="routerType == 3 && item.type">
                            <img v-if="item.numb_type == item.type" :src="point" alt="">
                            <img v-else :src="error" alt="">
                        </div>
                        <div style="height:22px" v-else>
                            <img v-if="item.item_type == 1 && item.state == 1" :src="point" alt="">
                            <img v-else-if="item.item_type == 2 && item.state == 1" :src="nopoint" alt="">
                            <img v-else-if="item.item_type == 3 && item.state == 1" :src="error" alt="">
                            <div class="img_block" v-else></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <modal-show ref="modalshow" :windowdate="windowdate"></modal-show>
        <slect-show ref="selectshow" :selectdate="selectdate" :overwritedate="overwritedate"></slect-show>
        <query-show ref="queryshow"></query-show>
        <treat-show ref="treatshow" :treatdate="treatdate"></treat-show>
    </div>
</template>

<script>
    import point from "assets/images/tableft/point.png";
    import nopoint from "assets/images/tableft/nopoint.png";
    import error from "assets/images/tableft/error.png";
    import { getData } from "@/api/data";
    import { postData } from '@/api/postData';
    import modalShow from "../components/showModal"
    import slectShow from "../components/selectModal"
    import queryShow from "../components/showModalQuery"
    import treatShow from "../components/treatmentModal"
    export default {
        name: 'InterrogationNewRight2',
        data() {
            return {
                point,
                nopoint,
                error,
                rightList:[],
                caseid:0,
                windowdate:{},
                routerType:4,
                routerSwitch:["interrogation","bodyInspect","assistInspect","resultInspect","resultTreat"],
                selectdate:{},
                overwritedate:[],
                querywindate:{},
                treatdate:{}
            }
        },
        components:{ modalShow,slectShow,queryShow,treatShow },
        methods: {
            getD(){
                switch (this.$route.name) {
                    case 'bodyInspect':
                        this.getPhysicalRegionList()
                    break;
                    case 'assistInspect':
                        this.getAssistantList()
                    break;
                    case 'resultInspect':
                        this.getIquiryList()
                    break;
                    case 'resultTreat':
                        this.getTreatmentList()
                    break;
                }
            },
            handlePerform(it){
                switch (this.$route.name) {
                    case 'bodyInspect':
                        this.getPhysicalExaminationResult(it)
                    break;
                    case 'assistInspect':
                        this.addAssistantBasis(it)
                    break;
                    case 'resultInspect':
                        this.quiryModal(it)
                    break;
                    case 'resultTreat':
                        this.medicenModal(it)
                    break;
                }
            },
            getPhysicalExaminationResult(it){
                console.log(it);
                let physical_arr = []
                // let addres = {}
                // addres.tool_region_id = it.tool_region_id
                // addres.name = it.third_name
                physical_arr.push(it.id)
                postData("/v1/exercise/addPhysical",{physical_arr}).then(res => {
                    if (res.res_code == 1) {
                      this.getPhysicalRegionList()
                      this.$parent.getPhysicalResultList()
                    } else {
                      console.log(res);  
                    }
                })
            },
            addAssistantBasis(it){
                postData("/v1/exercise/addAssistant",{assistant_arr:[it.id]}).then(res => {
                    if (res.res_code == 1) {
                        this.getAssistantList()
                        this.$parent.getAssists()
                    } else {
                        console.log(res);
                    }
                })
            },
            quiryModal(it){
                this.selectdate = it
                this.$refs.selectshow.showModals()
            },
            medicenModal(it){
                this.treatdate = it
                this.$refs.treatshow.showModals(it.usetype)
            },
            showModalWind(it){
                console.log(it);
                this.windowdate = it
                this.windowdate.result_media_url = "http://sfile.9mededu.com/mtt/Data/main/Cases/" + it.url
                // this.windowdate.explain = it.explain
                if (this.$route.name == "resultInspect") {
                    if (it.answer_type == it.type) {
                        this.querywindate = it
                        this.$refs.queryshow.showModals()
                    } else {
                        this.selectdate = it
                        this.$refs.selectshow.showErrmodal()
                    }
                } else {
                    if (it.item_type == 3) {
                        this.$refs.modalshow.showSeeModals()
                    } else {
                        this.$refs.modalshow.showModals() 
                    }
                }
                // this.$refs.modalshow.showSeeModals()
                // if (it.content) {
                //     if (it.content.result) {
                //         this.windowdate = it.content.result[0]
                //         if (it.content.result[0].result_media_type != "None") {
                //           this.windowdate.result_media_url = "http://sfile.9mededu.com/mtt/Data/main/Cases/" + it.content.result[0].detail[0].result_media_url  
                //         }
                //         if (it.content.result[0].item_type == 3) {
                //             this.windowdate.explain = it.content.result[0].deduct_reason
                //             this.$refs.modalshow.showSeeModals()
                //         } else {
                //             this.$refs.modalshow.showModals() 
                //         }
                //     } else {
                //         this.windowdate = it.content
                //         this.windowdate.explain = it.explain
                //         this.windowdate.result_media_type = it.content.type
                //         if (it.content.result_media_type != "None") {
                //             if (it.content.result_media_type != "ExaminationReport") {
                //                 this.windowdate.result_media_url = "http://sfile.9mededu.com/mtt/Data/main/Cases/" + it.content.detail[0].report 
                //                 this.windowdate.result_media_type = it.content.detail[0].type
                //             }
                //         }
                //         if (it.item_type == 3) {
                //             this.windowdate.explain = it.deduct_reason
                //            this.$refs.modalshow.showSeeModals()
                //         } else {
                //            this.$refs.modalshow.showModals()  
                //         }  
                //     }
                // } else {
                //     if (it.selectList) {
                //         if (it.numb_type == it.selectList.type) {
                //             this.querywindate = it
                //             this.$refs.queryshow.showModals()
                //         } else {
                //             this.selectdate = it
                //             this.$refs.selectshow.showErrmodal()
                //         }
                //     }else{
                //         this.windowdate = it
                //         if (it.item_type == 3) {
                //             this.windowdate.explain = it.deduct_reason
                //             this.$refs.modalshow.showSeeModals()
                //         } else {
                //             switch (this.windowdate.usetypename) {
                //                 case "药品":
                //                     this.windowdate.usetypenumber = 1
                //                     break;
                //                 case "护理":
                //                     this.windowdate.usetypenumber = 2
                //                     break;
                //                 case "手术":
                //                     this.windowdate.usetypenumber = 3
                //                     break;
                //                 case "其他":
                //                     this.windowdate.usetypenumber = 4
                //                     break;
                //             }
                //             let postdata = {
                //                 type:this.windowdate.usetypenumber
                //             }
                //             if (this.windowdate.usetypenumber == 1) {
                //                 postdata.key = String(this.windowdate.medicine_id)
                //             }
                //             postData("train/getTreatmentResult",postdata).then(res => {
                //                 if (res.res_code == 1) {
                //                     this.windowdate.answer = res.data
                //                     switch (this.windowdate.usetypename) {
                //                         case "药品":
                //                             let answeList1 = []
                //                             answeList1.push({
                //                                 name: '药品名称',
                //                                 act2:this.windowdate.answer.answer.medicine_name,
                //                                 act1:this.windowdate.answer.history.drug_name
                //                             }) 
                //                             answeList1.push({
                //                                 name: '药物用法',
                //                                 act2:this.windowdate.answer.answer.usage,
                //                                 act1:this.windowdate.answer.history.usage
                //                             }) 
                //                             answeList1.push({
                //                                 name: '药物剂量',
                //                                 act2:this.windowdate.answer.answer.dosage,
                //                                 act1:this.windowdate.answer.history.drug_use_dose
                //                             }) 
                //                             answeList1.push({
                //                                 name: '时间间隔',
                //                                 act2:this.windowdate.answer.answer.frequency,
                //                                 act1:this.windowdate.answer.history.frequency
                //                             }) 
                //                             answeList1.push({
                //                                 name: '应用理由',
                //                                 act2:this.windowdate.answer.answer.reason_for_using,
                //                                 act1:this.windowdate.answer.history.drug_use_reason
                //                             }) 
                //                             this.windowdate.answerList = answeList1
                //                             break;
                //                         case "护理":
                //                             let answeList2 = []
                //                             answeList2.push({
                //                                 name: '护理名称',
                //                                 act2:this.windowdate.answer.answer.nursing_level[0].nursing_level,
                //                                 act1:this.windowdate.answer.history.nursing_level.level
                //                             }) 
                //                             answeList2.push({
                //                                 name: '护理常规',
                //                                 act2:this.windowdate.answer.answer.nursing_routine[0] ? this.windowdate.answer.answer.nursing_routine[0].nursing_routine : '',
                //                                 act1:this.windowdate.answer.history.nursing_routine
                //                             }) 
                //                             answeList2.push({
                //                                 name: '应用理由',
                //                                 act2:this.windowdate.answer.answer.nursing_level[0].reason_for_using,
                //                                 act1:this.windowdate.answer.history.nursing_level.reason
                //                             }) 
                //                             this.windowdate.answerList = answeList2
                //                             this.windowdate.usetypenumber = 2
                //                             break;
                //                         case "手术":
                //                             let answeList3 = []
                //                             answeList3.push({
                //                                 name: '手术名称',
                //                                 act2:this.windowdate.answer.answer.operation,
                //                                 act1:this.windowdate.answer.history.operation_name
                //                             }) 
                //                             answeList3.push({
                //                                 name: '应用理由',
                //                                 act2:this.windowdate.answer.answer.reason_for_using,
                //                                 act1:this.windowdate.answer.history.use_reason
                //                             }) 
                //                             this.windowdate.answerList = answeList3
                //                             this.windowdate.usetypenumber = 3
                //                             break;
                //                         case "其他":
                //                             let answeList4 = []
                //                             answeList4.push({
                //                                 name: '其他名称',
                //                                 act2:this.windowdate.answer.answer.other_name,
                //                                 act1:this.windowdate.answer.history.item_name
                //                             }) 
                //                             answeList4.push({
                //                                 name: '应用理由',
                //                                 act2:this.windowdate.answer.answer.reason_for_using,
                //                                 act1:this.windowdate.answer.history.use_reason
                //                             }) 
                //                             this.windowdate.answerList = answeList4
                //                             this.windowdate.usetypenumber = 4
                //                             break;
                //                     }
                //                     this.$refs.modalshow.showAnswer()
                //                 }else{
                //                     console.log(res);
                //                 }
                //             })
                //         }
                //     } 
                // } 
            },
            getPhysicalRegionList(){
                postData('/v1/exercise/getPhysicalList', {case_id:this.caseid}).then((res) => {
                    if (res.res_code == 1) {
                        res.data.forEach(element => {
                            element.state = element.is_check
                        });
                        this.rightList = res.data
                    } else {
                       console.log(res); 
                    }
                })
            },
            getAssistantList(){
                postData('/v1/exercise/getAssistantList', {case_id:this.caseid}).then((res) => {
                    if (res.res_code == 1) {
                        res.data.forEach(element => {
                            element.state = element.is_check
                        });
                        this.rightList = res.data
                    } else {
                       console.log(res); 
                    }
                })
            },
            getIquiryList(){
                postData('/v1/exercise/getElementListByQuasiDiagnose', {page_num:1,page_size:999}).then((res) => {
                    if (res.res_code == 1) {
                        res.data.forEach(element => {
                            element.name = element.element_name
                        });
                        this.rightList = res.data
                        this.$parent.getQuasiDiagnosis()
                        // getData('train/getQuasiDiagnosis').then(it => {
                        //     if (it.res_code == 1) {
                        //         this.overwritedate = it.data
                        //         for (let i = 0; i < res.data.list.length; i++) {
                        //             switch (res.data.list[i].type) {
                        //                 case "PrincipalDiagnosis":
                        //                    res.data.list[i].numb_type = 1 
                        //                 break;
                        //                 case "SecondaryDiagnosis":
                        //                    res.data.list[i].numb_type = 2 
                        //                 break;
                        //                 case "DifferentialDiagnosis":
                        //                    res.data.list[i].numb_type = 3 
                        //                 break;
                        //             }
                        //             for (let p = 0; p < it.data.length; p++) {
                        //                 if (res.data.list[i].id == it.data[p].case_type_id) {
                        //                     res.data.list[i].selectList = it.data[p]
                        //                 }
                        //             }
                        //         }
                        //         this.rightList = res.data.list
                        //         this.$parent.getQuasiDiagnosis()
                        //     } else {
                        //         console.log(it); 
                        //     }
                        // })
                    } else {
                       console.log(res); 
                    }
                })
            },
            getTreatmentList(){
                postData('/v1/exercise/getTreatmentItemList', {case_id:this.caseid}).then((res) => {
                    if (res.res_code == 1) {
                        let addList = []
                        res.data.medicine.forEach(element => {
                            element.name = element.name
                            element.usetype = 1
                            element.usetypename = "药品"
                            addList.push(element)
                        });
                        res.data.nursing.forEach(element => {
                            element.name = element.name
                            element.usetype = 2
                            element.usetypename = "护理"
                            addList.push(element)
                        });
                        res.data.operation.forEach(element => {
                            element.name = element.operation
                            element.usetype = 3
                            element.usetypename = "手术"
                            addList.push(element)
                        });
                        res.data.other.forEach(element => {
                            element.name = element.name
                            element.usetype = 4
                            element.usetypename = "其他"
                            addList.push(element)
                        });
                        addList.forEach(element => {
                            element.numb_type = element.item_type
                            element.state = element.is_check
                        });
                        this.$parent.getTreatPlan()
                        this.rightList = addList
                        // console.log(this.rightList,"rightList");
                    } else {
                       console.log(res); 
                    }
                })
            },
            changeRootType(){
                this.routerSwitch.forEach((element,index) => {
                    if (element == this.$route.name) {
                        console.log(index);
                        this.routerType = index
                    }
                });
            },
            textType(text){
                switch (text) {
                    case 1:
                        return "主要诊断"
                    break;
                    case 2:
                        return "次要诊断"
                    break;
                    case 3:
                        return "鉴别诊断"
                    break;
                }
            }
        },
        mounted() {
            this.caseid = parseInt(this.$route.params.case_id)
            this.changeRootType()
            this.getD()
        }
    }
</script>

<style lang="less" scoped>
    .right2{
        background: #FFFFFF;
        border-radius: 2px 2px 0px 0px;
        height: 84vh;
        overflow: auto;
        width: 60%;
        // height: 100vh;
        background: #ffffff;
        margin: 10px;
        margin-left: 5px;
        border-radius: 2px 2px 0px 0px;
        .right2_main{
            padding-top: 40px;
            padding-left: 30px;
            padding-right: 30px;
            .right2_main_list{
                .right2_main_list_title{
                    display: flex;
                    align-items: center;
                    border-bottom: 1px solid #EDEDED;
                    padding-bottom: 11.5px;
                    p{
                        font-family: PingFangSC-Medium;
                        font-size: 16px;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: justify;
                    }
                    .title_right{
                        display: flex;
                        align-items: center;
                        margin-left: auto;
                        p{
                            margin-left: 50px;
                            margin-right: 50px;
                        }
                    }
                    .title_left{
                        margin-left: 30px;
                    }
                }
                .right2_main_list_main{
                    display: flex;
                    align-items: center;
                    border-bottom: 1px solid #EDEDED;
                    padding-bottom: 11.5px;
                    margin-top: 11.5px;
                    .title_main_left{
                        margin-left: 30px;
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #333333;
                            letter-spacing: 0;
                            text-align: justify;
                        }
                    }
                    .title_main_right{
                        display: flex;
                        align-items: center;
                        margin-left: auto;
                        .title_main_right_single{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #333333;
                            letter-spacing: 0;
                            text-align: center;
                            margin-left: 50px;
                            margin-right: 30px;
                            width: 64px;
                        }
                        .title_main_right_block{
                            width: 70px;
                            height: 26px;
                            border: 1px solid #4098FF;
                            border-radius: 2px;
                            border-radius: 2px; 
                            margin-left: 50px;
                            margin-right: 35px;
                            cursor: pointer;
                            p{
                                font-family: PingFangSC-Regular;
                                font-size: 14px;
                                color: #4098FF;
                                letter-spacing: 0;
                                text-align: center;
                                text-align: center;
                                line-height: 26px;
                            }
                        }
                        img{
                            width: 22px;
                            height: 22px;
                            margin-left: 50px;
                            margin-right: 55px;
                        }
                        .img_block{
                            width: 22px;
                            height: 22px;
                            margin-left: 50px;
                            margin-right: 55px;
                        }
                    }
                }
            }
        }
    }
</style>