<template>
    <div class="inter_new">
      <new-left :visitsList="visitsList" :physicalList="physicalList" :auxiliaryList="auxiliaryList" :diagnosisList="diagnosisList" :treatmentList="treatmentList"></new-left>
      <new-right v-if="$route.name == 'interrogation'"></new-right>
      <new-right-type ref="newright2" v-else></new-right-type>
    </div>
</template>

<script>
    import newLeft from "./InterrogationNewLeft"
    import newRight from "./InterrogationNewRight"
    import newRightType from "./InterrogationNewRight2"
    import { postData } from '@/api/postData'
    import { getData } from "@/api/data"
    export default {
        name: 'InterrogationNew',
        components: {newLeft,newRight,newRightType},
        data() {
            return {
                visitsList:[],
                physicalList:[],
                auxiliaryList:[],
                diagnosisList:[],
                treatmentList:[]
            }
        },
        methods: {
            getD(){
                this.getTalkHistory()
                this.getPhysicalResultList()
                this.getAssists()
                this.getQuasiDiagnosis(),
                this.getTreatPlan()
            },
            getTalkHistory(){
                postData("/v1/exercise/getCheckedInquiries",{case_id:parseInt(this.$route.params.case_id)}).then((res) => {
                    // console.log(res);
                    if (res.res_code == 1) {
                        res.data.forEach(element => {
                            element.showExplain = true
                        });
                        this.visitsList = res.data
                    }else{
                        console.log(res);
                    }
                })
            },
            getPhysicalResultList(){
                postData("/v1/exercise/getCheckedPhysical",{case_id:parseInt(this.$route.params.case_id)}).then((res) => {
                    if (res.res_code == 1) {
                        this.physicalList = res.data
                    }else{
                        console.log(res);
                    }
                })
            },
            getAssists(){
                postData("/v1/exercise/getCheckedAssistant",{case_id:parseInt(this.$route.params.case_id)}).then((res) => {
                     if (res.res_code == 1) {
                       this.auxiliaryList = res.data
                     }
                })
            },
            getQuasiDiagnosis(){
                postData("/v1/exercise/getQuasiDiagnoseList").then((res) => {
                    // console.log(res);
                    if (res.res_code == 1) {
                        this.diagnosisList = res.data
                    }else{
                        console.log(res);
                    }
                })
            },
            getTreatPlan(){
                postData("/v1/exercise/getPatientHandle").then((r) => {
                    if (r.data.id) {
                        postData("/v1/exercise/getTreatmentHandleDetail",{lx_patient_handle_id:r.data.id}).then((res) => {
                            if (res.res_code == 1) {
                                let addList = []
                                res.data.medicine_plan_list.forEach(element => {
                                    element.name = element.name
                                    element.usetype = 1
                                    element.usetypename = "药品"
                                    addList.push(element)
                                });
                                res.data.nursing_plan_list.forEach(element => {
                                    element.name = element.nursing_level_name
                                    element.usetype = 2
                                    element.usetypename = "护理"
                                    addList.push(element)
                                });
                                res.data.operation_plan_list.forEach(element => {
                                    element.name = element.operation
                                    element.usetype = 3
                                    element.usetypename = "手术"
                                    addList.push(element)
                                });
                                res.data.other_plan_list.forEach(element => {
                                    element.name = element.name
                                    element.usetype = 4
                                    element.usetypename = "其他"
                                    addList.push(element)
                                });
                                addList.forEach(element => {
                                    element.numb_type = element.item_type
                                });
                                // console.log(addList);
                                this.treatmentList = addList
                            }else{
                                console.log(res);
                            }
                        })
                    }
                })
            },
            changeData(data){
                console.log(data);
                let contents = []
                for (let i = 0; i < data.length; i++) {
                    contents.push(JSON.parse(data[i].content))
                }
                return contents
            }
        },
        mounted() {
            this.getD()
            // console.log(this.$route.name);
        },
    }
</script>

<style lang="less" scoped>
    .inter_new{
        display: flex;
        align-items: flex-start;
    }
</style>