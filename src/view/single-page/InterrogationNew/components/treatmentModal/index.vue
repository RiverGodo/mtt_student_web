<template>
    <Modal v-model="model" footer-hide width="480">
        <p slot="header" style="color:#333333;text-align:center;font-size: 16px;">
            <span>治疗</span>
        </p>
        <div class="modal_main">
            <p class="modal_main_title">【{{treatdate.usetypename}}】{{treatdate.name}}</p>
            <Form ref="medicenForm" :label-width="70" :model="formValidate" :rules="ruleValidate">
                <FormItem v-if="formtype == 1" prop="MusageSelect" :label="formname[formtype].name1">
                    <Select v-model="formValidate.MusageSelect" :placeholder="formname[formtype].hoder1">
                        <Option v-for="(item, index) in usageList" :key="index" :value="item.id">{{item.name}}</Option>
                    </Select>
                </FormItem>
                <FormItem v-if="formtype == 1 || formtype == 2" prop="MdoseInput" :label="formname[formtype].name2">
                    <Input v-model="formValidate.MdoseInput" :placeholder="formname[formtype].hoder2"/>
                </FormItem>
                <FormItem v-if="formtype == 1" prop="MtimeSelect" :label="formname[formtype].name3">
                    <Select v-model="formValidate.MtimeSelect" :placeholder="formname[formtype].hoder3">
                        <Option v-for="(item, index) in intervalList" :key="index" :value="item.id">{{item.name}}</Option>
                    </Select>
                </FormItem>
                <FormItem prop="MresonInput" label="应用理由">
                    <Input v-model="formValidate.MresonInput" type="textarea" :autosize="{minRows: 5,maxRows: 5}" placeholder="请输入应用理由"/>
                </FormItem>
            </Form>
            <div class="modal_main_btn">
                <div @click="showModals(0)" class="modal_main_btn_left">
                    <p>取消</p>
                </div>
                <div @click="addTreatment()" class="modal_main_btn_right">
                    <p>确认</p>
                </div>
            </div>
        </div>
    </Modal>
</template>

<script>
    import { getData } from "@/api/data";
    import { postData } from '@/api/postData';
    export default {
        name: 'treatmentModal',
        props:{
            treatdate:{
                type:Object,
                default:{}
            }
        },
        data() {
            return {
                 model:false,
                 formtype:1,
                 usageList:[],
                 intervalList:[],
                 formname:[
                     {

                     },
                     {
                         name1:"药物用法",
                         name2:"药物剂量",
                         name3:"时间间隔",
                         hoder1:"请选择药物用法",
                         hoder2:"请输入药物剂量",
                         hoder3:"请选择用药间隔时间",
                     },
                     {
                        name2:"护理常规",
                        hoder2:"请输入护理常规"
                     }
                 ],
                 formValidate:{
                     MusageSelect:"",
                     MdoseInput:"",
                     MtimeSelect:"",
                     MresonInput:""
                 },
                 ruleValidate:{
                     MusageSelect:[
                         {required: true, message: '请选择', trigger: 'blur'}
                     ],
                     MdoseInput:[
                         {required: true, message: '请输入内容', trigger: 'blur'}
                     ],
                     MtimeSelect:[
                         {required: true, message: '请选择', trigger: 'blur'}
                     ],
                     MresonInput:[
                         {required: true, message: '请输入全部内容', trigger: 'blur'}
                     ]
                 }
            }
        },
        methods: {
            showModals(typeid){
                this.delData()
                this.model = !this.model
                this.formtype= typeid
                if (typeid == 1) {
                    let uslistMain = []
                    postData('/v1/common/getTreatmentCategory',{type:7}).then(res => {
                        if (res.res_code == 1) {
                            postData('/v1/common/getTreatmentCategory',{type:10}).then(res2 => {
                                if (res2.res_code == 1) {
                                    res.data.forEach(element => {
                                        uslistMain.push(element)
                                    });
                                    res2.data.forEach(element => {
                                        uslistMain.push(element)
                                    });
                                    this.usageList = uslistMain
                                } else {
                                    console.log(res);
                                }
                            })
                        } else {
                            console.log(res2);
                        }
                    })
                    let intervalistMain = []
                    postData('/v1/common/getTreatmentCategory',{type:8}).then(res => {
                        if (res.res_code == 1) {
                            postData('/v1/common/getTreatmentCategory',{type:11}).then(res2 => {
                                if (res2.res_code == 1) {
                                    res.data.forEach(element => {
                                        intervalistMain.push(element)
                                    });
                                    res2.data.forEach(element => {
                                        intervalistMain.push(element)
                                    });
                                    this.intervalList = intervalistMain
                                } else {
                                    console.log(res2);
                                }
                            })
                        } else {
                            console.log(res);
                        }
                    })
                }
            },
            addTreatment(){
                // console.log(this.treatdate);
                switch (this.formtype) {
                    case 1:
                        this.addTreatPlan()
                    break;
                    case 2:
                        this.addNursePlan()
                    break;
                    case 3:
                        this.addOperationPlan()
                    break;
                    case 4:
                        this.addOtherPlan()
                    break;
                }
            },
            delData(){
                this.formValidate.MusageSelect = ""
                this.formValidate.MtimeSelect = ""
                this.formValidate.MdoseInput = ""
                this.formValidate.MresonInput = ""
            },
            addTreatPlan(){
               let prodata = {} 
               prodata.lx_patient_handle_id = parseInt(localStorage.getItem('PATIENTID'))
               prodata.drug_type = this.treatdate.medicine_type
               prodata.medicine_id = this.treatdate.medicine_id
               prodata.dosage = this.formValidate.MdoseInput
               prodata.usage_id = this.formValidate.MusageSelect
               prodata.frequency_id = this.formValidate.MtimeSelect
               prodata.reason_for_using = this.formValidate.MresonInput
               prodata.drug_name = this.treatdate.medicine_name
               prodata.drug_first_id = this.treatdate.medicine_type == "西药" ? 6 : 9
               prodata.drug_second_id = this.treatdate.primary_id
               prodata.drug_third_id = this.treatdate.secondary_id
               postData('/v1/exercise/addMedicine',prodata).then(res => {
                   if (res) {
                       this.$parent.getTreatmentList()
                       this.showModals()
                   }
               }) 
            },
            addNursePlan(){
               let prodata = {} 
            //    console.log(this.treatdate);
               prodata.lx_patient_handle_id = parseInt(localStorage.getItem('PATIENTID'))
               prodata.reason_for_using = this.formValidate.MresonInput
               prodata.nursing_routine = this.formValidate.MdoseInput
               prodata.nursing_level_id = this.treatdate.nursing_level_id
               postData('/v1/exercise/addNursing',prodata).then(res => {
                   if (res) {
                       this.$parent.getTreatmentList()
                       this.showModals()
                   }else{
                       this.$Message.error('患者处置不属于该练习')
                   }
               }) 
            },
            addOperationPlan(){
               let prodata = {} 
               prodata.lx_patient_handle_id = parseInt(localStorage.getItem('PATIENTID'))
               prodata.operation = this.treatdate.name
               prodata.reason_for_using = this.formValidate.MresonInput
               postData('/v1/exercise/addOperation',prodata).then(res => {
                   if (res) {
                       this.$parent.getTreatmentList()
                       this.showModals()
                   }
               }) 
            },
            addOtherPlan(){
               let prodata = {} 
               prodata.lx_patient_handle_id = parseInt(localStorage.getItem('PATIENTID'))
               prodata.name = this.treatdate.name
               prodata.item_id = this.treatdate.id
               prodata.reason_for_using = this.formValidate.MresonInput
               postData('/v1/exercise/addOther',prodata).then(res => {
                   if (res) {
                       this.$parent.getTreatmentList()
                       this.showModals()
                   }
               }) 
            }
        }
    }
</script>

<style lang="less" scoped>
    .modal_main{
        .modal_main_title{
            font-family: PingFangSC-Medium;
            font-size: 20px;
            color: #4098FF;
            letter-spacing: 0;
            text-align: center;
            margin-bottom: 30px;
        }
        /deep/.ivu-form-item-label{
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #333333;
            letter-spacing: 0;
        }
        /deep/.ivu-form-item-label::before{
            content: "";
            margin-right: 0;
        }
        /deep/.ivu-select{
            line-height: 34px;
        }
        /deep/.ivu-select-selection{
            height: 34px;
            width: 350px;
            span{
                font-size: 16px;
            }
        }
        /deep/.ivu-input{
            height: 34px;
            width: 350px;
            font-size: 16px;
        }
        .modal_main_btn{
            display: flex;
            align-items: center;
            margin-top: 30px;
            .modal_main_btn_left{
                width: 100px;
                height: 28px;
                background: #FFFFFF;
                border: 1px solid #CDCED3;
                border-radius: 2px;
                border-radius: 2px;
                cursor: pointer;
                margin-left: auto;
                margin-right: 5px;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 14px;
                    color: #474C63;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 28px;
                }
            }
            .modal_main_btn_right{
                width: 100px;
                height: 28px;
                background: #4098FF;
                border: 1px solid #4098FF;
                border-radius: 2px;
                border-radius: 2px;
                cursor: pointer;
                margin-right: auto;
                margin-left: 5px;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 14px;
                    color: #ffffff;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 28px;
                }
            }
        }
    }
    /deep/.ivu-modal-body{
        padding: 30px;
    }
    /deep/.ivu-form-item-label{
        padding-right: 6px;
    }
</style>