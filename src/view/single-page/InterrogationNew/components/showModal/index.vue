<template>
    <div>
        <Modal v-model="model" footer-hide width="480">
            <p slot="header" style="color:#333333;text-align:center;font-size: 16px;">
                <span>查看结果</span>
            </p>
            <div class="modal_wind" style="min-height:260px;">
                <div v-if="windowdate.item_type == 3" class="modal_false">
                    <p class="modal_error">{{windowdate.explain}}</p>
                </div>
                <div v-else class="modal_true">
                    <!-- {{windowdate}} -->
                    <img v-if="windowdate.result_media_type == 'Picture'" :src="windowdate.result_media_url" alt="">
                    <video controls="controls" v-else-if="windowdate.result_media_type == 'Video'" :src="windowdate.result_media_url"></video>
                    <audio controls="controls" v-else-if="windowdate.result_media_type == 'Audio'" :src="windowdate.result_media_url"></audio>
                    <div v-else-if="windowdate.result_media_type == 'ExaminationReport'" class="exam_type">
                        <div class="exam_type_top">
                            <div style="width: 152px;" class="exam_type_top_single">
                                <p style="margin-left: 20px;">项目</p>
                            </div>
                            <div style="width: 92px;" class="exam_type_top_single">
                                <p>结果</p>
                            </div>
                            <div style="width: 108px;" class="exam_type_top_single">
                                <p>参考值</p>
                            </div>
                            <div style="width: 88px;" class="exam_type_top_single">
                                <p>单位</p>
                            </div>
                        </div>
                        <div v-for="(item, index) in windowdate.detail" :key="index" class="exam_type_main">
                            <div style="width: 152px;" class="exam_type_main_single">
                                <p style="margin-left: 20px;">{{item.name}}</p>
                            </div>
                            <div style="width: 92px;" class="exam_type_main_single">
                                <p>{{item.value}}</p>
                            </div>
                            <div style="width: 108px;" class="exam_type_main_single">
                                <p>{{item.refvalue}}</p>
                            </div>
                            <div style="width: 88px;overflow: hidden;" class="exam_type_main_single">
                                <p>{{item.units}}</p>
                            </div>
                        </div>
                    </div>
                    <p v-else class="modal_text">{{windowdate.result_text}}</p>
                    <div class="modal_explain">
                        <p><span>解析：</span>{{windowdate.explain}}</p>
                    </div>
                </div>
            </div>
            <div style="border:none" slot="footer">
                <!-- <Button type="error" size="large" long >Delete</Button> -->
            </div>
        </Modal>
        <Modal v-model="seeModal" class="err_wind" footer-hide width="360">
            <p slot="header" style="color:#333333;text-align:center;font-size: 16px;">
                <span>查看结果</span>
            </p>
            <p class="error_main">{{windowdate.explain}}</p>
            <div @click="showSeeModals()" class="btn_error">
                <p>确认</p>
            </div>
        </Modal>
        <Modal v-model="seeAnswer" footer-hide width="718">
            <p slot="header" style="color:#333333;text-align:center;font-size: 16px;">
                <span>查看结果</span>
            </p>
            <div class="answer_main">
                <div class="answer_main_top">
                    <div class="answer_main_top_left">
                        <p>我的治疗</p>
                    </div>
                    <div class="answer_main_top_right">
                        <p>参考答案</p>
                    </div>
                </div>
                <div v-for="(item, index) in windowdate.answerList" :key="index" class="answer_main_single">
                    <div class="answer_main_single_left">
                        <div class="answer_main_single_left_left">
                            <p>{{item.name}}</p>
                        </div>
                        <div class="answer_main_single_left_right">
                            <p>{{item.act1}}</p>
                        </div>
                    </div>
                    <div class="answer_main_single_right">
                        <p>{{item.act2}}</p>
                    </div>
                </div>
            </div>
            <div class="answer_explain">
                <p><span>解析：</span>{{windowdate.explain}}</p>
            </div>
        </Modal>
    </div>
</template>

<script>
    export default {
        name: 'showModal',
        props:{
            windowdate:{
                type:Object,
                default:{}
            }
        },
        data() {
            return {
                model:false,
                seeModal:false,
                seeAnswer:false
            }
        },
        methods: {
            showModals(){
                this.model = !this.model
            },
            showSeeModals(){
                this.seeModal = !this.seeModal
            },
            showAnswer(){
                this.seeAnswer = !this.seeAnswer
            }
        },
    }
</script>

<style lang="less" scoped>
    .modal_wind{
        .modal_true{
            .modal_text{
                font-family: PingFangSC-Regular;
                font-size: 16px;
                color: #333333;
                letter-spacing: 0;
                text-align: left;
            }
            img{
                width: 440px;
                margin: 0 auto;
                display: block;
            }
            video{
                width: 440px;
                margin: 0 auto;
                display: block;
            }
            .modal_explain{
                width: 440px;
                margin: 0 auto;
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
            .exam_type{
                .exam_type_top{
                    height: 32px;
                    display: flex;
                    align-items: center;
                    background: #F0F0F7;
                    border-radius: 2px;
                    border-radius: 2px;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: left;
                    }
                }
                .exam_type_main{
                    display: flex;
                    align-items: center;
                    margin-top: 8px;
                    padding-bottom: 7.5px;
                    border-bottom: 1px solid #EDEDED;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #333333;
                        letter-spacing: 0;
                    }
                }
            }
        }
    }
    .err_wind{
        .error_main{
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #333333;
            letter-spacing: 0;
            text-align: justify;
            line-height: 28px;
        }
        .btn_error{
            width: 120px;
            height: 34px;
            background: #4098FF;
            border-radius: 2px;
            border-radius: 2px;
            cursor: pointer;
            margin: 0 auto;
            margin-top: 30px;
            p{
                font-family: PingFangSC-Regular;
                font-size: 14px;
                color: #FFFFFF;
                letter-spacing: 0;
                text-align: center;
                line-height: 34px;
            }
        }
    }
    .answer_main{
        .answer_main_top{
            display: flex;
            align-items: center;
            .answer_main_top_left{
                width: 399px;
                height: 40px;
                background: #FFFFFF;
                border: 1px solid #EDEDED;  
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 16px;
                    color: #333333;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 40px;
                }
            }
            .answer_main_top_right{
                width: 280px;
                height: 40px;
                background: #FFFFFF;
                border: 1px solid #EDEDED;  
                border-left: none;
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 16px;
                    color: #D05F00;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 40px;
                }
            }
        }   
        .answer_main_single{
            display: flex;
            align-items: center;
            .answer_main_single_left{
                display: flex;
                align-items: center;
                .answer_main_single_left_left{
                    width: 119px;
                    height: 40px;
                    background: #FFFFFF;
                    border: 1px solid #EDEDED;
                    border-top: none;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: center;
                        line-height: 40px;
                    }
                }
                .answer_main_single_left_right{
                    width: 279px;
                    height: 40px;
                    background: #FFFFFF;
                    border: 1px solid #EDEDED;
                    border-top: none;
                    border-left: none;
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #333333;
                        letter-spacing: 0;
                        text-align: left;
                        line-height: 40px;
                        margin-left: 20px;
                    }
                }
            }
            .answer_main_single_right{
                width: 280px;
                height: 40px;
                background: #FFFFFF;
                border: 1px solid #EDEDED;
                border-top: none;
                border-left: none;
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    color: #333333;
                    letter-spacing: 0;
                    text-align: left;
                    line-height: 40px;
                    margin-left: 20px;
                }
            }
        }
    }
    .answer_explain{
        width: 100%;
        height: 58px;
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
            line-height: 58px;
            margin-left: 15px;
        }
    }
    /deep/.ivu-modal-body{
        padding: 20px;
    }
    .exam_type_main_single{
        p{
            overflow:hidden;
            text-overflow:ellipsis;
            white-space:nowrap;
        }
    }
</style>