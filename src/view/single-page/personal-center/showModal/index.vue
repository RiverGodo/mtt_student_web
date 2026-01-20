<template>
    <div>
        <Modal v-model="model" footer-hide width="560">
            <p slot="header" style="color:#333333;text-align:center;font-size: 16px;">
                <span>查看结果</span>
            </p>
            <div class="modal_wind" style="min-height:260px;">
                <div v-if="windowdate.question" class="modal_false">
                    <div class="question">
                        <img :src="teacherhead" alt="">
                        <p>{{windowdate.question}}</p>
                    </div>
                    <div class="question">
                        <img :src="patienthead" alt="">
                        <p>{{windowdate.answer}}</p>
                    </div>
                    <div class="modal_explain">
                        <p><span>解析：</span>{{windowdate.explain}}</p>
                    </div>
                </div>
                <div v-else class="modal_true">
                    <!-- {{windowdate}} -->
                    <img v-if="windowdate.type == 1" :src="mediaUrl+windowdate.url" alt="">
                    <video controls="controls" v-else-if="windowdate.type == 3" :src="mediaUrl+windowdate.url"></video>
                    <audio controls="controls" v-else-if="windowdate.type == 2" :src="mediaUrl+windowdate.url"></audio>
                    <div v-else-if="windowdate.type == null" class="exam_type">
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
                        <div v-for="(item, index) in JSON.parse(windowdate.content)" :key="index" class="exam_type_main">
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
    </div>
</template>

<script>
import mediaUrl from "../../../../../config/media";
    export default {
        name: 'showModal',
        props:{
            windowdate:{
                type:Object,
                default:{}
            },
            teacherhead:{
                type:String,
                default:''
            },
            patienthead:{
                type:String,
                default:''
            }
        },
        data() {
            return {
                model:false,
                mediaUrl,
            }
        },
        methods: {
            showModals(){
                this.model = !this.model
            }
        },
        mounted(){
        }
    }
</script>

<style lang="less" scoped>
    .modal_wind{
        .modal_false{
            margin: 0 10px;
            .question{
                display: flex;
                align-items: center;
                margin-bottom: 30px;
                img{
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    margin-right: 20px;
                }
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    color: #333333;
                    letter-spacing: 0;
                    text-align: justify;
                    line-height: 28px;
                }
            }
        }
        .modal_explain{
            width: 500px;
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
        .modal_true{
            margin: 0 10px;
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