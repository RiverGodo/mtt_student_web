<template>
    <div>
        <Modal v-model="iquirySelectModal" footer-hide :width="iqueryType ? '500' : '700'">
            <div slot="header">
                <div class="header_main">
                    <div class="header_left">
                        <img :src="step1" alt="">
                        <p>设置诊断</p>
                    </div>
                    <div class="header_line"></div>
                    <div v-if="iqueryType" class="header_right">
                        <img :src="step2" alt="">
                        <p>添加依据</p>
                    </div>
                    <div v-else class="header_right">
                        <img :src="step3" alt="">
                        <p style="color: #4098FF;">添加依据</p>
                    </div>
                </div>
            </div>
            <div class="iquerytype1">
                <div class="iquerytype1_top">
                    <p>当前诊断：<span v-if="selectdate.type == 1">【主要诊断】</span><span v-else-if="selectdate.type == 2">【次要诊断】</span><span v-else-if="selectdate.type == 3">【鉴别诊断】</span>{{selectdate.name}}</p>
                </div>
                <div v-if="iqueryType" class="iquerytype1_main">
                    <div @click="selectDiagnos(1)" class="iquerytype1_main_single">
                        <p>主要诊断</p>
                    </div>
                    <div @click="selectDiagnos(2)" class="iquerytype1_main_single">
                        <p>次要诊断</p>
                    </div>
                    <div @click="selectDiagnos(3)" class="iquerytype1_main_single">
                        <p>鉴别诊断</p>
                    </div>
                </div>
                <div v-else class="iquerytype2_main">
                    <div class="iquerytype2_left">
                        <div v-if="selectIqueryList.length == 0" class="iquerytype2_left_none">
                            <img :src="nocontent" alt="">
                            <p>请在右侧添加诊断依据</p>
                        </div>
                        <div v-else class="iquerytype2_left_main">
                            <div class="iquerytype2_left_main_block">
                                <p class="iquerytype2_left_main_block_title">支持依据</p>
                                <div class="iquerytype2_left_main_block_list">
                                    <div v-for="(item, index) in selectIqueryList" :key="index" class="iquerytype2_left_main_block_list_single">
                                        <p style="min-width: 60px;" v-if="item.type == 1">【问诊】</p>
                                        <p style="min-width: 60px;" v-else-if="item.type == 2">【查体】</p>
                                        <p style="min-width: 60px;" v-else-if="item.type == 3">【辅检】</p>
                                        <p class="singlehove">{{item.title}}</p>
                                        <img @click="deleIquery(item)" :src="delect" alt="">
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="iquerytype2_left_end">
                            <div @click="handleType()" class="iquerytype2_left_end_left">
                                <p>上一步</p>
                            </div>
                            <div @click="saveIquery()" class="iquerytype2_left_end_right">
                                <p>保存</p>
                            </div>
                        </div>
                    </div>
                    <div class="line"></div>
                    <div class="iquerytype2_right">
                        <div class="right2_tab">
                            <div class="right2_tab_left">
                                <div class="right2_tab_single select">
                                    <p>支持依据</p>
                                </div>
                                <div @click="handleMessage()" class="right2_tab_single">
                                    <p>排除依据</p>
                                </div>
                            </div>
                            <div class="right2_tab_right">
                                <p v-if="queryindex == 1">问诊</p>
                                <p v-else-if="queryindex == 2">体格检查</p>
                                <p v-else-if="queryindex == 3">辅助检查</p>
                                <img @click="showQueryTab()" :src="select" alt="">
                                <div v-show="selectquery" class="tab_show_block">
                                    <div @click="changeQuery(1)" class="tab_show_block_single">
                                        <p :style="queryindex == 1 ? 'color: #4098FF;':''">问诊</p>
                                        <img v-show="queryindex == 1" :src="right" alt="">
                                    </div>
                                    <div @click="changeQuery(2)" class="tab_show_block_single">
                                        <p :style="queryindex == 2 ? 'color: #4098FF;':''">体格检查</p>
                                        <img v-show="queryindex == 2" :src="right" alt="">
                                    </div>
                                    <div @click="changeQuery(3)" class="tab_show_block_single">
                                        <p :style="queryindex == 3 ? 'color: #4098FF;':''">辅助检查</p>
                                        <img v-show="queryindex == 3" :src="right" alt="">
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="right2_main">
                            <div v-show="queryindex == 1 || queryindex == 0" class="right2_block">
                                <div class="right2_block_title">
                                    <div class="block"></div>
                                    <p>问诊</p>
                                </div>
                                <p v-for="(item, index) in iqueryList" :key="index" v-show="item.type == 1" @click="selectQues(item)" class="right2_list">{{item.title}}</p>
                            </div>
                            <div v-show="queryindex == 2 || queryindex == 0" class="right2_block">
                                <div class="right2_block_title">
                                    <div class="block"></div>
                                    <p>体格检查</p>
                                </div>
                                <p v-for="(item, index) in iqueryList" :key="index" v-show="item.type == 2" @click="selectQues(item)" class="right2_list">{{item.title}}</p>
                            </div>
                            <div v-show="queryindex == 3 || queryindex == 0" class="right2_block">
                                <div class="right2_block_title">
                                    <div class="block"></div>
                                    <p>辅助检查</p>
                                </div>
                                <p v-for="(item, index) in iqueryList" :key="index" v-show="item.type == 3" @click="selectQues(item)" class="right2_list">{{item.title}}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
        <Modal v-model="errmodal" :closable="false" footer-hide width="320">
            <div class="errmain">
                <div class="errmain_top">
                    <img :src="diagoerror" alt="">
                    <!-- <p v-if="selectdate.answer_type == 1">主要诊断错误</p>
                    <p v-else-if="selectdate.answer_type == 2">次要诊断错误</p>
                    <p v-else-if="selectdate.answer_type == 3">鉴别诊断错误</p> -->
                    <p>{{answerType}}诊断错误</p> 
                </div>
                <div class="errmian_desc">
                    <p>{{selectdate.explain}}</p>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script>
    import step1 from "assets/images/tabright/step1.png"
    import step2 from "assets/images/tabright/step2.png"
    import step3 from "assets/images/tabright/step3.png"
    import diagoerror from "assets/images/tabright/diagoerror.png"
    import nocontent from "assets/images/tabright/nocontent.png"
    import select from "assets/images/tabright/select.png"
    import delect from "assets/images/tabright/delect.png"
    import right from "assets/images/tabright/right.png"
    import { getData } from "@/api/data";
    import { postData } from '@/api/postData';
    export default {
        name: 'selectModal',
        props:{
            selectdate:{
                type:Object,
                default:{}
            },
            overwritedate:{
                type:Array,
                default:[]
            }
        },
        watch:{
            iquirySelectModal(newval,oldval){
                if (oldval) {
                    this.iqueryType = true
                }
            }
        },
        data() {
            return {
                iquirySelectModal:false,
                step1,
                step2,
                step3,
                nocontent,
                select,
                diagoerror,
                delect,
                right,
                errmodal:false,
                iqueryType:true,
                iqueryList:[],
                selectIqueryList:[],
                selectquery:false,
                queryindex:0,
                indextype:0,
                answerType:''
            }
        },
        methods: {
            showModals(){
                this.queryindex = 0
                this.selectIqueryList = []
                this.iquirySelectModal = !this.iquirySelectModal
            },
            selectDiagnos(index){
                console.log(this.selectdate);
                let objectlist = this.selectdate
                objectlist.case_type_id = objectlist.id
                // objectlist.type = index
                this.indextype = index
                objectlist.case_diagnosis_name = objectlist.name
                let darrays = []
                darrays[0] = objectlist
                if (this.overwritedate.lenght != 0) {
                    this.overwritedate.forEach(element => {
                        darrays.push(element)
                    });
                }
                if(this.selectdate.answer_type == null){
                    this.answerType = index == '1' ? '主要' : index == '2' ? '次要' : '鉴别'
                    postData('/v1/exercise/getBasisListByQuasiDiagnose',{quasi_diagnose_id:this.selectdate.id}).then(res1 => {
                        if (res1.res_code == 1) {
                            this.iqueryType = false
                            this.iqueryList = res1.data
                        } else {
                            console.log(res1);
                        }
                    })
                }
                else if(this.selectdate.answer_type == index){
                    postData('/v1/exercise/getBasisListByQuasiDiagnose',{quasi_diagnose_id:this.selectdate.id}).then(res1 => {
                        if (res1.res_code == 1) {
                            // res1.data.forEach(element => {
                            //     element.content = JSON.parse(element.content)
                            // });
                            this.iqueryType = false
                            this.iqueryList = res1.data
                        } else {
                            console.log(res1);
                        }
                    })
                } else {
                    this.answerType = index == '1' ? '主要' : index == '2' ? '次要' : '鉴别'
                    this.showModals()
                    this.showErrmodal()
                    // postData("train/doQuasiDiagnosis",{diagnosis_array:JSON.stringify(darrays)}).then(res => {
                    //     this.$parent.getIquiryList()
                    //     this.showModals()
                    //     this.showErrmodal()
                    // })
                }
                
            },
            showQueryTab(){
                this.selectquery = !this.selectquery
            },
            showErrmodal(){
                this.errmodal = !this.errmodal 
            },
            changeQuery(index){
                if (this.queryindex == index) {
                    this.queryindex = 0
                } else {
                    this.queryindex = index
                }
                this.showQueryTab()
            },
            selectQues(it){
                if (it.select) {
                    if (it.select == 0) {
                        it.select = 1
                        it.state = 2
                        this.selectIqueryList.push(it) 
                        it.select = 0
                    }
                }else{
                    it.select = 1
                    it.state = 2
                    this.selectIqueryList.push(it)  
                    it.select = 0
                }
                console.log(it);
            },
            deleIquery(it){
                this.selectIqueryList.forEach((element,index) => {
                    if (it.id == element.id) {
                        element.select = 0
                        this.selectIqueryList.splice(index,1)
                    }
                });
            },
            handleType(){
                this.iqueryType = true
                this.selectIqueryList = []
            },
            handleMessage(){
                this.$Message.warning('不能添加排除依据');
            },
            saveIquery(){
                let objectlist = this.selectdate
                objectlist.case_type_id = objectlist.id
                objectlist.type = this.indextype
                objectlist.case_diagnosis_name = objectlist.name
                let darrays = []
                darrays[0] = objectlist
                darrays[0].basis = '[]'
                let realDarrays = []
                this.selectIqueryList.forEach(element => {
                    realDarrays.push({
                        lx_case_basis_id:element.id,
                        type:1
                    })
                });
                if (this.overwritedate.lenght != 0) {
                    this.overwritedate.forEach(element => {
                        darrays.push(element)
                    });
                }
                darrays[0].case_element_id = darrays[0].id
                console.log(realDarrays);
                postData("/v1/exercise/addQuasiDiagnose",{quasi_diagnose_arr:darrays}).then(res => {
                    if (res.res_code == 1) {
                        this.selectIqueryList.forEach(element => {
                            element.operate = "添加依据"
                        });
                        postData('/v1/exercise/addBasis',{quasi_diagnose_id:res.data[this.selectdate.id],basis_arr:realDarrays}).then(res1 => {
                            if (res1.res_code == 1) {
                                this.selectIqueryList = []
                                this.$parent.getIquiryList()
                                this.showModals()
                            } else {
                                console.log(res1);
                            }
                        })
                    } else {
                        console.log(res);
                    }
                })
            }
        }
    }
</script>

<style lang="less" scoped>
    .header_main{
        display: flex;
        align-items: center;
        .header_left{
            display: flex;
            align-items: center;
            margin-left: auto;
            p{
                font-family: PingFangSC-Regular;
                font-size: 16px;
                color: #4098FF;
                letter-spacing: 0;
                text-align: justify;
            }
        }
        .header_right{
            display: flex;
            align-items: center;
            margin-right: auto;
            p{
                font-family: PingFangSC-Regular;
                font-size: 16px;
                color: #9397AD;
                letter-spacing: 0;
                text-align: justify;
            }
        }
        img{
            width: 25px;
            height: 22px;
            margin-right: 5px;
        }
        .header_line{
            width: 80px;
            height: 1px;
            background: #4098FF;
            margin-left: 10px;
            margin-right: 10px;
        }
    }
    .iquerytype1{
        .iquerytype1_top{
            height: 40px;
            background: #F0F0F7;
            p{
                font-family: PingFangSC-Regular;
                font-size: 14px;
                color: #333333;
                letter-spacing: 0;
                text-align: justify;
                margin-left: 30px;
                line-height: 40px;
            }
        }
        .iquerytype1_main{
            padding-top: 50px;
            padding-bottom: 50px;
            .iquerytype1_main_single{
                width: 200px;
                height: 38px;
                background: #FFFFFF;
                border: 1px solid #333333;
                border-radius: 2px;
                border-radius: 2px;
                margin: 0 auto;
                margin-bottom: 20px;
                cursor: pointer;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    color: #333333;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 38px;
                }
            }
            .iquerytype1_main_single:hover{
                background: #4098FF;
                border: 1px solid #4098FF;
                p{
                    color: #FFFFFF;
                }
            }
        }
        .iquerytype2_main{
            display: flex;
            align-items: flex-start;
            .iquerytype2_left{
                .iquerytype2_left_none{
                    height: 297.5px;
                    width: 349.5px;
                    margin-top: 100px;
                    img{
                        width: 38px;
                        height: 38px;
                        margin: 0 auto;
                        display: block;
                        margin-bottom: 20px;
                    }
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 14px;
                        color: #9397AD;
                        letter-spacing: 0;
                        text-align: justify;
                        text-align: center;
                    }
                }
                .iquerytype2_left_main{
                    margin-bottom: 84.5px;
                    min-height: 297.5px;
                    .iquerytype2_left_main_block{
                        margin-left: 20px;
                        margin-top: 15px;
                        .iquerytype2_left_main_block_title{
                            font-family: PingFangSC-Medium;
                            font-size: 16px;
                            color: #4098FF;
                            letter-spacing: 0;
                            margin-bottom: 10px;
                        }
                        .iquerytype2_left_main_block_list{
                            .iquerytype2_left_main_block_list_single{
                                display: flex;
                                align-items: center;
                                margin-bottom: 10px;
                                p{
                                    font-family: PingFangSC-Regular;
                                    font-size: 14px;
                                    color: #333333;
                                    letter-spacing: 0;
                                    text-align: justify;
                                    cursor: pointer;
                                }
                                img{
                                    width: 14px;
                                    height: 14px;
                                    cursor: pointer;
                                    margin-left: 10px;
                                    display: none;
                                }
                                .singlehove{
                                    overflow: hidden;
                                    display: -webkit-box;
                                    -webkit-line-clamp: 1;
                                    -webkit-box-orient: vertical;
                                }
                                .singlehove:hover{
                                    text-decoration: underline;
                                }
                            }
                            .iquerytype2_left_main_block_list_single:hover{
                                img{
                                    display: block;
                                }
                            }
                        }
                    }
                }
                .iquerytype2_left_end{
                    display: flex;
                    align-items: center;
                    width: 349.5px;
                    height: 49.5px;
                    border-top: 1px solid #EDEDED;
                    .iquerytype2_left_end_left{
                        background: #FFFFFF;
                        border: 1px solid #333333;
                        border-radius: 2px;
                        border-radius: 2px;
                        width: 100px;
                        height: 28px;
                        cursor: pointer;
                        margin-left: 70px;
                        margin-right: 5px;
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 14px;
                            color: #333333;
                            letter-spacing: 0;
                            text-align: center;
                            line-height: 28px;
                        }
                    }
                    .iquerytype2_left_end_right{
                        background: #4098FF;
                        border-radius: 2px;
                        border-radius: 2px;
                        width: 100px;
                        height: 28px;
                        cursor: pointer;
                        margin-right: 70px;
                        margin-left: 5px;
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 14px;
                            color: #FFFFFF;
                            letter-spacing: 0;
                            text-align: center;
                            line-height: 28px;
                        }
                    }
                }
            }
            .line{
                width: 1px;
                height: 100%;
                background: #EDEDED;
                min-height: 448px;
            }
            .iquerytype2_right{
                width: 350px;
                min-width: 350px;
                // border-left: 1px solid #EDEDED;
                .right2_tab{
                    display: flex;
                    align-items: flex-end;
                    margin-top: 5px;
                    border-bottom: 1px solid #EDEDED;
                    .right2_tab_left{
                        display: flex;
                        align-items: center;
                        margin-left: 9.5px;
                        .right2_tab_single{
                            width: 80px;
                            height: 25px;
                            background: #9397AD;
                            border-radius: 4px 4px 0 0;
                            cursor: pointer;
                            p{
                                font-family: PingFangSC-Regular;
                                font-size: 14px;
                                color: #FFFFFF;
                                letter-spacing: 0;
                                text-align: justify;
                                text-align: center;
                                line-height: 28px;
                            }
                        }
                        .select{
                            background: #4098FF;
                        }
                    }
                    .right2_tab_right{
                        display: flex;
                        align-items: center;
                        margin-left: auto;
                        margin-right: 20px;
                        margin-bottom: 3px;
                        position: relative;
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 12px;
                            color: #333333;
                            letter-spacing: 0;
                            text-align: justify;
                            margin-right: 5px;
                        }
                        img{
                            width: 18px;
                            cursor: pointer;
                        }
                        .tab_show_block{
                            width: 100px;
                            background: #FFFFFF;
                            box-shadow: 0 2px 5px 0 rgba(54,64,115,0.20);
                            border-radius: 2px;
                            border-radius: 2px;
                            position: absolute;
                            top: 20px;
                            right: 0px;
                            padding-top: 10px;
                            padding-bottom: 10px;
                            .tab_show_block_single{
                                display: flex;
                                align-items: center;
                                margin-left: 10px;
                                margin-bottom: 10px;
                                cursor: pointer;
                                img{
                                    width: 12px;
                                    height: 12px;
                                    margin-left: auto;
                                    margin-right: 10px;
                                }
                                p{
                                    font-family: PingFangSC-Regular;
                                    font-size: 12px;
                                    color: #333333;
                                    letter-spacing: 0;
                                }
                            }
                        }
                    }
                }
                .right2_main{
                    .right2_block{
                        padding-left: 14.5px;
                        margin-top: 14px;
                        border-bottom: 1px solid #EDEDED;
                        padding-bottom: 9.5px;
                        .right2_block_title{
                            display: flex;
                            align-items: center;
                            margin-bottom: 5px;
                            .block{
                                width: 4px;
                                height: 14px;
                                background: #4098FF;
                                margin-right: 5px;
                            }
                            p{
                                font-family: PingFangSC-Medium;
                                font-size: 14px;
                                color: #4098FF;
                                letter-spacing: 0;
                            }
                        }
                    }
                    .right2_list{
                        font-family: PingFangSC-Regular;
                        font-size: 14px;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: justify;
                        cursor: pointer;
                        margin-bottom: 5px;
                    }
                    .right2_list:hover{
                        text-decoration: underline;
                    }
                }
            }
        }
    }
    .errmain{
        padding: 40px 30px 50px 30px;
        .errmain_top{
            display: flex;
            align-items: center;
            margin-bottom: 20px;
            img{
                width: 32px;
                height: 32px;
                margin-right: 10px;
            }
            p{
                font-family: PingFangSC-Medium;
                font-size: 20px;
                color: #333333;
                letter-spacing: 0;
                text-align: center;
            }
        }
        .errmian_desc{
            p{
                font-family: PingFangSC-Regular;
                font-size: 14px;
                color: #333333;
                letter-spacing: 0;
            }
        }
    }
    /deep/ .ivu-modal-body{
        padding: 0;
    }
    /deep/ .ivu-modal-header{
        padding-top: 20px;
        padding-bottom: 20px;
        border: none;
    }
</style>