<template>
    <div class="reports_main">
        <div class="reports_main_top">
            <div class="reports_main_top_left">
                <div class="block"></div>
                <img :src="headerData.img_url" alt="">
                <div class="single_right">
                    <p class="right_top">{{headerData.realname}}的练习报告</p>
                    <div class="right_bottom">
                        <span>练习用时：</span>
                        <p>{{headerData.use_time}}</p>
                        <span>病例名称：</span>
                        <p>{{headerData.case_name}}</p>
                    </div>
                </div>
            </div>
            <div class="reports_main_top_right">
                <div class="right_single">
                    <div class="right_single_top">
                        <span>{{headerData.score}}分</span>
                        <p>/100分</p>
                    </div>
                    <p class="right_single_bottom">个人得分</p>
                </div>
                <div class="right_single">
                    <div class="right_single_top">
                        <span>¥{{headerData.student_treat_cost}}</span>
                        <p>/¥{{headerData.standard_treat_cost}}</p>
                    </div>
                    <p class="right_single_bottom">辅检费用</p>
                </div>
            </div>
        </div>
        <div class="reports_main_middle">
            <div class="middle_top">
                <div class="middle_top_left">
                    <div class="left_block">
                        <p @click="changeTab('name1')" v-show="activePane !='name1'">答案对比</p>
                        <p v-show="activePane =='name1'" style="color: #4098FF;">答案对比</p>
                        <div v-show="activePane =='name1'" class="block"></div>
                    </div>
                    <div class="left_block">
                        <p @click="changeTab('name3')" v-show="activePane !='name3'">病例提纲</p>
                        <p v-show="activePane =='name3'" style="color: #4098FF;">病例提纲</p>
                        <div v-show="activePane =='name3'" class="block"></div>
                    </div>
                </div>
                <div v-show="activePane =='name1'" class="middle_top_right">
                    <div class="right_block">
                        <img :src="score17" alt="">
                        <p>得分项</p>
                    </div>
                    <div class="right_block">
                        <img :src="error17" alt="">
                        <p>扣分项</p>
                    </div>
                    <div class="right_block">
                        <img :src="info17" alt="">
                        <p>中立项</p>
                    </div>
                </div>
                <div v-show="activePane =='name3'" class="middle_top_right">
                        <div class="right_block">
                            <div style="background: rgb(172, 237, 141);" class="block"></div>
                            <p>全部选对</p>
                        </div>
                        <div class="right_block">
                            <div style="background: rgb(255, 210, 120);" class="block"></div>
                            <p>部分选对</p>
                        </div>
                        <div class="right_block">
                            <div style="background: rgb(255, 145, 145);" class="block"></div>
                            <p>全部未选</p>
                        </div>
                </div>
            </div>
            <div v-show="activePane =='name1'" class="middle_main">
                <div class="middle_main_block">
                    <div class="block_left">
                        <div class="block_left_img">
                            <img class="imgmain" :src="message1" alt="">
                        </div>
                        <p>病例信息</p>
                        <div class="line"></div>
                    </div>
                    <div class="block_right">
                        <div class="block_right_top">
                            <p>病例信息</p>
                        </div>
                        <div class="block_right_bottom">
                            <div class="bottom_top">
                                <div class="bottom_top_left">
                                    <p>{{caseData.patient_division}}</p>
                                </div>
                                <p class="bottom_top_right">{{caseData.symptom}}</p>
                            </div>
                            <div class="bottom_end">
                                <img :src="caseData.patient_head_portrait_url" alt="">
                                <div class="bottom_end_right">
                                    <div class="bottom_end_right_top">
                                        <p>患者信息：{{changeCaseType(caseData.patient_name,'name')}} </p>
                                        <p>{{changeCaseType(caseData.nation,'nation')}} | {{changeCaseType(caseData.patient_age,'age')}}{{changeCaseType(caseData.patient_age_type,'agetype')}} | {{changeCaseType(caseData.patient_marital_status,'status')}}</p>
                                    </div>
                                    <p>病情陈述者：{{changeCaseType(caseData.medical_history_representor,'representor')}}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="middle_main_block">
                    <div class="block_left">
                        <div class="block_left_img">
                            <img class="imgmain" :src="message2" alt="">
                            <img class="imginfo" :src="open" alt="">
                        </div>
                        <p>诊断</p>
                        <div class="line"></div>
                    </div>
                    <div class="block_right2">
                        <div class="block_right_single">
                            <div class="block_right_top">
                                <p>主要诊断</p>
                            </div>
                            <div style="border:none;" class="block_right_bottom2">
                                <img v-if="mainDiagnostic.titleType == 1" class="scoreimg" :src="score20" alt="">
                                <img v-else-if="mainDiagnostic.titleType == 0" class="scoreimg" :src="info20" alt="">
                                <p class="score_title">{{mainDiagnostic.name}}</p>
                                <div v-if="mainDiagnostic.titleType == 0" class="block_info">
                                    <p>提示：这不是一个正确的诊断</p>
                                </div>
                                <div v-else>
                                    <span @click="changeAnswerState('mainDiagnostic',false)" v-if="mainDiagnostic.answerState">收起答案</span>
                                    <span @click="changeAnswerState('mainDiagnostic',true)" v-else>答案对比</span>
                                    <span @click="checkOutline()">查看提纲</span>
                                </div>
                                <div @click="changeTitleState('mainDiagnostic',false)" v-if="mainDiagnostic.titleState" class="openhide">
                                    <img :src="grayhide" alt="">
                                    <p>收起</p>
                                </div>
                                <div @click="changeTitleState('mainDiagnostic',true)" v-else class="openhide">
                                    <img :src="grayblock" alt="">
                                    <p>展开</p>
                                </div>
                            </div>
                            <div v-if="mainDiagnostic.titleState" class="block_main">
                                <div class="block_main_top">
                                    <div class="block_main_title">
                                        <p>支持依据</p>
                                    </div>
                                    <div class="block_main_middle">
                                        <div v-for="(item, index) in mainDiagnostic.support1" :key="index" @click="showWind(item)" class="middle_single">
                                            <img v-if="item.type == 1" :src="score18" alt="">
                                            <img v-else-if="item.type == 0" :src="error18" alt="">
                                            <img v-else-if="item.type == 2" :src="info18" alt="">
                                            <div class="middle_single_type">
                                                <p>问诊</p>
                                            </div>
                                            <p :style="mainDiagnostic.answerState ? item.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item.title}}</p>
                                        </div>
                                        <div v-if="mainDiagnostic.support1none.length && mainDiagnostic.answerState" class="middle_none">
                                            <div class="middle_none_title">
                                                <div class="block"></div>
                                                <p>未采集的问诊依据：</p>
                                            </div>
                                            <div class="middle_none_main">
                                                <p v-for="(item, index) in mainDiagnostic.support1none" :key="index+'none1'">{{item}}</p>
                                            </div>
                                        </div>
                                        <div v-for="(item, index) in mainDiagnostic.support2" :key="index+'q'" @click="showWind(item)" class="middle_single">
                                            <img v-if="item.type == 1" :src="score18" alt="">
                                            <img v-else-if="item.type == 0" :src="error18" alt="">
                                            <img v-else-if="item.type == 2" :src="info18" alt="">
                                            <div style="background: #FFE6D9;" class="middle_single_type">
                                                <p style="color: #FF8243;">查体</p>
                                            </div>
                                            <p :style="mainDiagnostic.answerState ? item.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item.title}}</p>
                                        </div>
                                        <div v-if="mainDiagnostic.support2none.length && mainDiagnostic.answerState" class="middle_none">
                                            <div class="middle_none_title">
                                                <div class="block"></div>
                                                <p>未采集的查体依据：</p>
                                            </div>
                                            <div class="middle_none_main">
                                                <p v-for="(item, index) in mainDiagnostic.support2none" :key="index+'none2'">{{item}}</p>
                                            </div>
                                        </div>
                                        <div v-for="(item, index) in mainDiagnostic.support3" :key="index+'e'" @click="showWind(item)" class="middle_single">
                                            <img v-if="item.type == 1" :src="score18" alt="">
                                            <img v-else-if="item.type == 0" :src="error18" alt="">
                                            <img v-else-if="item.type == 2" :src="info18" alt="">
                                            <div style="background: #EFDCFF;" class="middle_single_type">
                                                <p style="color: #C078FF;">辅检</p>
                                            </div>
                                            <p :style="mainDiagnostic.answerState ? item.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item.title}}</p>
                                        </div>
                                        <div v-if="mainDiagnostic.support3none.length && mainDiagnostic.answerState" class="middle_none">
                                            <div class="middle_none_title">
                                                <div class="block"></div>
                                                <p>未采集的问诊依据：</p>
                                            </div>
                                            <div class="middle_none_main">
                                                <p v-for="(item, index) in mainDiagnostic.support3none" :key="index+'none3'">{{item}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-if="mainDiagnostic.interpretation" class="block_main_end">
                                    <div class="end_title">
                                        <p>诊断解读</p>
                                    </div>
                                    <div class="end_main">
                                        <p>{{mainDiagnostic.interpretation}}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="block_right_single">
                            <div class="block_right_top">
                                <p>次要诊断</p>
                            </div>
                            <div v-for="(item, index) in secondDiagnostic" :key="index+'second'" class="block_right_main">
                                <div class="block_right_bottom2">
                                    <img v-if="item.titleType == 1" class="scoreimg" :src="score20" alt="">
                                    <img v-else-if="item.titleType == 0" class="scoreimg" :src="error20" alt="">
                                    <!-- <img v-else-if="item.titleType == 2" class="scoreimg" :src="info20" alt=""> -->
                                    <p class="score_title">{{item.name}}</p>
                                    <div v-if="item.titleType == 0" class="block_info">
                                        <p>提示：这不是一个正确的诊断</p>
                                    </div>
                                    <div v-else>
                                        <span @click="changeAnswerState('secondDiagnostic',false,index)" v-if="item.answerState">收起答案</span>
                                        <span @click="changeAnswerState('secondDiagnostic',true,index)" v-else>答案对比</span>
                                        <span @click="checkOutline()">查看提纲</span>
                                    </div>
                                    <div @click="changeTitleState('secondDiagnostic',false,index)" v-if="item.titleState" class="openhide">
                                        <img :src="grayhide" alt="">
                                        <p>收起</p>
                                    </div>
                                    <div @click="changeTitleState('secondDiagnostic',true,index)" v-else class="openhide">
                                        <img :src="grayblock" alt="">
                                        <p>展开</p>
                                    </div>
                                </div>
                                <div v-if="item.titleState" class="block_main">
                                <div class="block_main_top">
                                    <div class="block_main_title">
                                        <p>支持依据</p>
                                    </div>
                                    <div class="block_main_middle">
                                        <div v-for="(item2, index) in item.support1" :key="index" @click="showWind(item2)" class="middle_single">
                                            <img v-if="item2.type == 1" :src="score18" alt="">
                                            <!-- <img v-else-if="item2.type == 3" :src="error18" alt=""> -->
                                            <img v-else-if="item2.type == 0" :src="info18" alt="">
                                            <div class="middle_single_type">
                                                <p>问诊</p>
                                            </div>
                                            <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                        </div>
                                        <div v-if="item.support1none.length && item.answerState" class="middle_none">
                                            <div class="middle_none_title">
                                                <div class="block"></div>
                                                <p>未采集的问诊依据：</p>
                                            </div>
                                            <div class="middle_none_main">
                                                <p v-for="(item2, index) in item.support1none" :key="index+'none1'">{{item2}}</p>
                                            </div>
                                        </div>
                                        <div v-for="(item2, index) in item.support2" :key="index+'q'" @click="showWind(item2)" class="middle_single">
                                            <img v-if="item2.type == 1" :src="score18" alt="">
                                            <img v-else-if="item2.type == 3" :src="error18" alt="">
                                            <img v-else-if="item2.type == 2" :src="info18" alt="">
                                            <div style="background: #FFE6D9;" class="middle_single_type">
                                                <p style="color: #FF8243;">查体</p>
                                            </div>
                                            <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                        </div>
                                        <div v-if="item.support2none.length && item.answerState" class="middle_none">
                                            <div class="middle_none_title">
                                                <div class="block"></div>
                                                <p>未采集的查体依据：</p>
                                            </div>
                                            <div class="middle_none_main">
                                                <p v-for="(item2, index) in item.support2none" :key="index+'none2'">{{item2}}</p>
                                            </div>
                                        </div>
                                        <div v-for="(item2, index) in item.support3" :key="index+'e'" @click="showWind(item2)" class="middle_single">
                                            <img v-if="item2.type == 1" :src="score18" alt="">
                                            <img v-else-if="item2.type == 3" :src="error18" alt="">
                                            <img v-else-if="item2.type == 2" :src="info18" alt="">
                                            <div style="background: #EFDCFF;" class="middle_single_type">
                                                <p style="color: #C078FF;">辅检</p>
                                            </div>
                                            <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                        </div>
                                        <div v-if="item.support3none.length && item.answerState" class="middle_none">
                                            <div class="middle_none_title">
                                                <div class="block"></div>
                                                <p>未采集的问诊依据：</p>
                                            </div>
                                            <div class="middle_none_main">
                                                <p v-for="(item2, index) in item.support3none" :key="index+'none3'">{{item2}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div v-if="item.interpretation" class="block_main_end">
                                    <div class="end_title">
                                        <p>诊断解读</p>
                                    </div>
                                    <div class="end_main">
                                        <p>{{item.interpretation}}</p>
                                    </div>
                                </div>
                            </div>
                            </div>
                            <div v-if="secondDiagnosticNone.length">
                                <div v-if="secondShowNone" class="block_right_bottom2">
                                <div @click="changeNoneState('secondShowNone',false)" class="bottom_btn">
                                    <p>查看未添加的次要诊断（{{secondDiagnosticNone.length}}项）</p>
                                    <img :src="whiteopen" alt="">
                                </div>
                            </div>
                            <div v-else class="block_right_bottom2_open">
                                <div @click="changeNoneState('secondShowNone',true)" class="bottom_btn">
                                    <p>收起未添加的次要诊断（{{secondDiagnosticNone.length}}项）</p>
                                    <img :src="whitehide" alt="">
                                </div>
                                <div v-for="(item, index) in secondDiagnosticNone" :key="index+'z'" class="bottom2_open_single">
                                    <div class="bottom2_open_single_title">
                                        <div class="open_title_left">
                                            <div class="block"></div>
                                            <p>{{item.name}}</p>
                                        </div>
                                        <span @click="checkOutline()">查看提纲</span>
                                        <div @click="changeTitleState('secondDiagnosticNone',false,index)" v-if="item.titleState" class="open_title_right">
                                            <img :src="grayhide" alt="">
                                            <p>收起</p>
                                        </div>
                                        <div @click="changeTitleState('secondDiagnosticNone',true,index)" v-else class="open_title_right">
                                            <img :src="grayblock" alt="">
                                            <p>展开</p>
                                        </div>
                                    </div>
                                    <div v-if="item.titleState" class="bottom2_open_single_main">
                                        <div class="bottom2_open_single_main_type1">
                                            <div class="type_title">
                                                <p>支持依据</p>
                                            </div>
                                            <div class="type1_main">
                                                <div v-for="(item2, index) in item.supportList[0]" :key="index+'wa'" class="type1_main_single">
                                                    <div class="type1_main_single_left">
                                                        <p>问诊</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                                <div v-for="(item2, index) in item.supportList[1]" :key="index+'ws'" class="type1_main_single">
                                                    <div style="background: #FFE6D9;" class="type1_main_single_left">
                                                        <p style="color: #FF8243;">查体</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                                <div v-for="(item2, index) in item.supportList[2]" :key="index+'wd'" class="type1_main_single">
                                                    <div style="background: #EFDCFF;" class="type1_main_single_left">
                                                        <p style="color: #C078FF;">辅检</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-if="item.interpretation" class="bottom2_open_single_main_type2">
                                            <div class="type_title">
                                                <p>诊断解读</p>
                                            </div>
                                            <div class="type2_main">
                                                <p>{{item.interpretation}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </div>
                            
                        </div>
                        <div class="block_right_single">
                            <div class="block_right_top">
                                <p>鉴别诊断</p>
                            </div>
                            <div v-for="(item, index) in thirdDiagnostic" :key="index+'second'" class="block_right_main">
                                <div class="block_right_bottom2">
                                    <img v-if="mainDiagnostic.titleType == 1" class="scoreimg" :src="score20" alt="">
                                    <img v-else-if="mainDiagnostic.titleType == 0" class="scoreimg" :src="info20" alt="">
                                    <p class="score_title">{{item.name}}</p>
                                    <div v-if="item.titleType == 0" class="block_info">
                                        <p>提示：这不是一个正确的诊断</p>
                                    </div>
                                    <div v-else>
                                        <span @click="changeAnswerState('thirdDiagnostic',false,index)" v-if="item.answerState">收起答案</span>
                                        <span @click="changeAnswerState('thirdDiagnostic',true,index)" v-else>答案对比</span>
                                        <span @click="checkOutline()">查看提纲</span>
                                    </div>
                                    <div @click="changeTitleState('thirdDiagnostic',false,index)" v-if="item.titleState" class="openhide">
                                        <img :src="grayhide" alt="">
                                        <p>收起</p>
                                    </div>
                                    <div @click="changeTitleState('thirdDiagnostic',true,index)" v-else class="openhide">
                                        <img :src="grayblock" alt="">
                                        <p>展开</p>
                                    </div>
                                </div>
                                <div v-if="item.titleState" class="block_main">
                                    <div class="block_main_top">
                                        <div class="block_main_title">
                                            <p>支持依据</p>
                                        </div>
                                        <div class="block_main_middle">
                                            <div v-for="(item2, index) in item.support1" :key="index" @click="showWind(item2.content)" class="middle_single">
                                                <img v-if="item2.type == 1" :src="score18" alt="">
                                                <img v-else-if="item2.type == 3" :src="error18" alt="">
                                                <img v-else-if="item2.type == 2" :src="info18" alt="">
                                                <div class="middle_single_type">
                                                    <p>问诊</p>
                                                </div>
                                                <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                            </div>
                                            <div v-if="item.support1none.length && item.answerState" class="middle_none">
                                                <div class="middle_none_title">
                                                    <div class="block"></div>
                                                    <p>未采集的问诊依据：</p>
                                                </div>
                                                <div class="middle_none_main">
                                                    <p v-for="(item2, index) in item.support1none" :key="index+'none1'">{{item2}}</p>
                                                </div>
                                            </div>
                                            <div v-for="(item2, index) in item.support2" :key="index+'q'" @click="showWind(item2.content)" class="middle_single">
                                                <img v-if="item2.type == 1" :src="score18" alt="">
                                                <img v-else-if="item2.type == 3" :src="error18" alt="">
                                                <img v-else-if="item2.type == 2" :src="info18" alt="">
                                                <div style="background: #FFE6D9;" class="middle_single_type">
                                                    <p style="color: #FF8243;">查体</p>
                                                </div>
                                                <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                            </div>
                                            <div v-if="item.support2none.length && item.answerState" class="middle_none">
                                                <div class="middle_none_title">
                                                    <div class="block"></div>
                                                    <p>未采集的查体依据：</p>
                                                </div>
                                                <div class="middle_none_main">
                                                    <p v-for="(item2, index) in item.support2none" :key="index+'none2'">{{item2}}</p>
                                                </div>
                                            </div>
                                            <div v-for="(item2, index) in item.support3" :key="index+'e'" @click="showWind(item2.content)" class="middle_single">
                                                <img v-if="item2.type == 1" :src="score18" alt="">
                                                <img v-else-if="item2.type == 3" :src="error18" alt="">
                                                <img v-else-if="item2.type == 2" :src="info18" alt="">
                                                <div style="background: #EFDCFF;" class="middle_single_type">
                                                    <p style="color: #C078FF;">辅检</p>
                                                </div>
                                                <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                            </div>
                                            <div v-if="item.support3none.length && item.answerState" class="middle_none">
                                                <div class="middle_none_title">
                                                    <div class="block"></div>
                                                    <p>未采集的问诊依据：</p>
                                                </div>
                                                <div class="middle_none_main">
                                                    <p v-for="(item2, index) in item.support3none" :key="index+'none3'">{{item2}}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="block_main_top">
                                        <div class="block_main_title">
                                            <p>排除依据</p>
                                        </div>
                                        <div class="block_main_middle">
                                            <div v-for="(item2, index) in item.ruleout1" :key="index" @click="showWind(item2.content)" class="middle_single">
                                                <img v-if="item2.type == 1" :src="score18" alt="">
                                                <img v-else-if="item2.type == 3" :src="error18" alt="">
                                                <img v-else-if="item2.type == 2" :src="info18" alt="">
                                                <div class="middle_single_type">
                                                    <p>问诊</p>
                                                </div>
                                                <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                            </div>
                                            <div v-if="item.ruleout1none.length && item.answerState" class="middle_none">
                                                <div class="middle_none_title">
                                                    <div class="block"></div>
                                                    <p>未采集的问诊依据：</p>
                                                </div>
                                                <div class="middle_none_main">
                                                    <p v-for="(item2, index) in item.ruleout1none" :key="index+'none1'">{{item2}}</p>
                                                </div>
                                            </div>
                                            <div v-for="(item2, index) in item.ruleout2" :key="index+'q'" @click="showWind(item2.content)" class="middle_single">
                                                <img v-if="item2.type == 1" :src="score18" alt="">
                                                <img v-else-if="item2.type == 3" :src="error18" alt="">
                                                <img v-else-if="item2.type == 2" :src="info18" alt="">
                                                <div style="background: #FFE6D9;" class="middle_single_type">
                                                    <p style="color: #FF8243;">查体</p>
                                                </div>
                                                <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                            </div>
                                            <div v-if="item.ruleout2none.length && item.answerState" class="middle_none">
                                                <div class="middle_none_title">
                                                    <div class="block"></div>
                                                    <p>未采集的查体依据：</p>
                                                </div>
                                                <div class="middle_none_main">
                                                    <p v-for="(item2, index) in item.ruleout2none" :key="index+'none2'">{{item2}}</p>
                                                </div>
                                            </div>
                                            <div v-for="(item2, index) in item.ruleout3" :key="index+'e'" @click="showWind(item2.content)" class="middle_single">
                                                <img v-if="item2.type == 1" :src="score18" alt="">
                                                <img v-else-if="item2.type == 3" :src="error18" alt="">
                                                <img v-else-if="item2.type == 2" :src="info18" alt="">
                                                <div style="background: #EFDCFF;" class="middle_single_type">
                                                    <p style="color: #C078FF;">辅检</p>
                                                </div>
                                                <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" class="midlle_single_title">{{item2.title}}</p>
                                            </div>
                                            <div v-if="item.ruleout3none.length && item.answerState" class="middle_none">
                                                <div class="middle_none_title">
                                                    <div class="block"></div>
                                                    <p>未采集的问诊依据：</p>
                                                </div>
                                                <div class="middle_none_main">
                                                    <p v-for="(item2, index) in item.ruleout3none" :key="index+'none3'">{{item2}}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="item.interpretation" class="block_main_end">
                                        <div class="end_title">
                                            <p>诊断解读</p>
                                        </div>
                                        <div class="end_main">
                                            <p>{{item.interpretation}}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        <div v-if="thirdDiagnosticNone.length">
                            <div v-if="thirdShowNone" class="block_right_bottom2">
                                <div @click="changeNoneState('thirdShowNone',false)" class="bottom_btn">
                                    <p>查看未添加的鉴别诊断（{{thirdDiagnosticNone.length}}项）</p>
                                    <img :src="whiteopen" alt="">
                                </div>
                            </div>
                            <div v-else class="block_right_bottom2_open">
                                <div @click="changeNoneState('thirdShowNone',true)" class="bottom_btn">
                                    <p>收起未添加的鉴别诊断（{{thirdDiagnosticNone.length}}项）</p>
                                    <img :src="whitehide" alt="">
                                </div>
                                <div v-for="(item, index) in thirdDiagnosticNone" :key="index+'z'" class="bottom2_open_single">
                                    <div class="bottom2_open_single_title">
                                        <div class="open_title_left">
                                            <div class="block"></div>
                                            <p>{{item.name}}</p>
                                        </div>
                                        <span @click="checkOutline()">查看提纲</span>
                                        <div @click="changeTitleState('thirdDiagnosticNone',false,index)" v-if="item.titleState" class="open_title_right">
                                            <img :src="grayhide" alt="">
                                            <p>收起</p>
                                        </div>
                                        <div @click="changeTitleState('thirdDiagnosticNone',true,index)" v-else class="open_title_right">
                                            <img :src="grayblock" alt="">
                                            <p>展开</p>
                                        </div>
                                    </div>
                                    <div v-if="item.titleState" class="bottom2_open_single_main">
                                        <div class="bottom2_open_single_main_type1">
                                            <div class="type_title">
                                                <p>支持依据</p>
                                            </div>
                                            <div class="type1_main">
                                                <div v-for="(item2, index) in item.supportList[0]" :key="index+'wa'" class="type1_main_single">
                                                    <div class="type1_main_single_left">
                                                        <p>问诊</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                                <div v-for="(item2, index) in item.supportList[1]" :key="index+'ws'" class="type1_main_single">
                                                    <div style="background: #FFE6D9;" class="type1_main_single_left">
                                                        <p style="color: #FF8243;">查体</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                                <div v-for="(item2, index) in item.supportList[2]" :key="index+'wd'" class="type1_main_single">
                                                    <div style="background: #EFDCFF;" class="type1_main_single_left">
                                                        <p style="color: #C078FF;">辅检</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="bottom2_open_single_main_type1">
                                            <div class="type_title">
                                                <p>排除依据</p>
                                            </div>
                                            <div class="type1_main">
                                                <div v-for="(item2, index) in item.ruloutList[0]" :key="index+'wa'" class="type1_main_single">
                                                    <div class="type1_main_single_left">
                                                        <p>问诊</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                                <div v-for="(item2, index) in item.ruloutList[1]" :key="index+'ws'" class="type1_main_single">
                                                    <div style="background: #FFE6D9;" class="type1_main_single_left">
                                                        <p style="color: #FF8243;">查体</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                                <div v-for="(item2, index) in item.ruloutList[2]" :key="index+'wd'" class="type1_main_single">
                                                    <div style="background: #EFDCFF;" class="type1_main_single_left">
                                                        <p style="color: #C078FF;">辅检</p>
                                                    </div>
                                                    <p class="type1_main_single_right">{{item2}}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-if="item.interpretation" class="bottom2_open_single_main_type2">
                                            <div class="type_title">
                                                <p>诊断解读</p>
                                            </div>
                                            <div class="type2_main">
                                                <p>{{item.interpretation}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="middle_main_block">
                    <div class="block_left">
                        <div class="block_left_img">
                            <img class="imgmain" :src="message3" alt="">
                            <img class="imginfo" :src="open" alt="">
                        </div>
                        <p>治疗</p>
                        <div class="line"></div>
                    </div>
                    <div class="block_right2">
                        <div class="block_right_single">
                            <div class="block_right_top">
                                <p>处置治疗</p>
                            </div>
                            <div v-for="(item, index) in treatmentList" :key="index+'treat'" class="block_right_main">
                                <div class="block_right_bottom2">
                                    <img v-if="item.titleType == 1" class="scoreimg" :src="score20" alt="">
                                    <img v-else-if="item.titleType == 3" class="scoreimg" :src="error20" alt="">
                                    <img v-else-if="item.titleType == 2" class="scoreimg" :src="info20" alt="">
                                    <p class="score_title">{{item.name}}</p>
                                    <span @click="changeAnswerState('treatmentList',false,index)" v-if="item.answerState">收起答案</span>
                                    <span @click="changeAnswerState('treatmentList',true,index)" v-else>答案对比</span>
                                    <div @click="changeTitleState('treatmentList',false,index)" v-if="item.titleState" class="openhide">
                                        <img :src="grayhide" alt="">
                                        <p>收起</p>
                                    </div>
                                    <div @click="changeTitleState('treatmentList',true,index)" v-else class="openhide">
                                        <img :src="grayblock" alt="">
                                        <p>展开</p>
                                    </div>
                                </div>
                                <div v-if="item.titleState" class="block_main">
                                    <div class="block_main_top">
                                        <div class="block_main_top_middle">
                                            <div v-for="(item2, index) in item.listMain" :key="index+'list'" class="block_main_top_middle_single">
                                                <p>{{item2.title}}：{{item2.name}}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="item.listNoneMain.length && item.answerState" style="background: #FCF3ED;" class="block_main_top">
                                        <div class="block_main_top_middle">
                                            <div class="block_main_top_middle_single">
                                                <p style="color: #E45800;">参考答案</p>
                                            </div>
                                            <div v-for="(item2, index) in item.listNoneMain" :key="index+'lists'" class="block_main_top_middle_single">
                                                <p>{{item2.title}}：{{item2.name}}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div v-if="item.interpretation" class="block_main_end">
                                        <div class="end_title">
                                            <p>处置解读</p>
                                        </div>
                                        <div class="end_main">
                                            <p>{{item.interpretation}}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="block_right_main">
                                <div class="block_right_bottom2">
                                    <p class="score_title">处置原则</p>
                                </div>
                                <div class="block_main">
                                    <div class="block_main_top">
                                        <div class="block_main_top_middle">
                                            <div class="block_main_top_middle_single">
                                                <p>{{treatmentDesc}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div v-if="treatmentShowNode" v-show="treatmentNoneList.length" class="block_right_bottom2">
                                <div @click="changeNoneState('treatmentShowNode',false)" class="bottom_btn">
                                    <p>查看未添加的治疗（{{treatmentNoneList.length}}项）</p>
                                    <img :src="whiteopen" alt="">
                                </div>
                            </div>
                            <div v-else v-show="treatmentNoneList.length" class="block_right_bottom2_open">
                                <div @click="changeNoneState('treatmentShowNode',true)" class="bottom_btn">
                                    <p>收起未添加的治疗（{{treatmentNoneList.length}}项）</p>
                                    <img :src="whitehide" alt="">
                                </div>
                                <div v-for="(item, index) in treatmentNoneList" :key="index+'z'" class="bottom2_open_single">
                                    <div class="bottom2_open_single_title">
                                        <div class="open_title_left">
                                            <div class="block"></div>
                                            <p>{{item.name}}</p>
                                        </div>
                                        <span @click="checkOutline()">查看提纲</span>
                                        <div @click="changeTitleState('treatmentNoneList',false,index)" v-if="item.titleState" class="open_title_right">
                                            <img :src="grayhide" alt="">
                                            <p>收起</p>
                                        </div>
                                        <div @click="changeTitleState('treatmentNoneList',true,index)" v-else class="open_title_right">
                                            <img :src="grayblock" alt="">
                                            <p>展开</p>
                                        </div>
                                    </div>
                                    <div v-if="item.titleState" class="bottom2_open_single_main">
                                        <div class="bottom2_open_single_main_type1">
                                            <div class="type1_main">
                                                <div v-for="(item2, index) in item.listMain" :key="index+'w'" class="type1_main_single">
                                                    <p class="type1_main_single_right">{{item2.title}}：{{item2.name}}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div v-if="item.interpretation" class="bottom2_open_single_main_type2">
                                            <div class="type_title">
                                                <p>处置解读</p>
                                            </div>
                                            <div class="type2_main">
                                                <p>{{item.interpretation}}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="middle_main_block">
                    <div class="block_left">
                        <div class="block_left_img">
                            <img class="imgmain" :src="message4" alt="">
                            <img class="imginfo" :src="open" alt="">
                        </div>
                        <p>信息采集</p>
                        <div class="line"></div>
                        <div class="point"></div>
                    </div>
                    <div class="block_right2">
                        <div v-for="(item, index) in informationList" :key="index" class="block_right2_main">
                            <div class="block_right2_single">
                                <p class="singlt_title">{{item.name}}</p>
                                <span @click="changeAnswerState('informationList',false,index)" v-if="item.answerState">收起答案</span>
                                <span @click="changeAnswerState('informationList',true,index)" v-else>答案对比</span>
                                <div @click="changeTitleState('informationList',false,index)" v-if="item.titleState" class="openhide">
                                    <img :src="grayhide" alt="">
                                    <p>收起</p>
                                </div>
                                <div @click="changeTitleState('informationList',true,index)" v-else class="openhide">
                                    <img :src="grayblock" alt="">
                                    <p>展开</p>
                                </div>
                            </div>
                            <div v-if="item.titleState" class="block_right2_end">
                                <div class="block_right2_end_main">
                                    <div class="block_right2_end_main_middle">
                                        <div v-for="(item2, index) in item.listMain" :key="index+'v'" class="main_middle_single">
                                            <img v-if="item2.type == 1" :src="score18" alt="">
                                            <img v-else-if="item2.type == 3" :src="error18" alt="">
                                            <img v-else-if="item2.type == 2" :src="info18" alt="">
                                            <p :style="item.answerState ? item2.area ? '': 'color: #9397AD;text-decoration: line-through;' : ''" >{{item2.title}}</p>
                                        </div>
                                    </div>
                                </div>
                                <div v-if="item.answerState" class="middle_none">
                                    <div class="middle_none_title">
                                        <div class="block"></div>
                                        <p>未采集的{{item.name}}依据：</p>
                                    </div>
                                    <div class="middle_none_main">
                                        <p v-for="(item2, index) in item.listNoneMain" :key="index">{{item2}}</p>
                                    </div>
                                </div>
                                <div class="block_right2_end_bottom">
                                    <div class="block_right2_end_bottom_title">
                                        <p>{{item.name}}解读</p>
                                    </div>
                                    <div class="block_right2_end_bottom_desc">
                                        <p>{{item.interpretation}}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="block_right2_main">
                            <div class="block_right2_single">
                                <p class="singlt_title">病例总结</p>
                                <div @click="changeNoneState('informationState',false)" v-if="informationState" class="openhide">
                                    <img :src="grayhide" alt="">
                                    <p>收起</p>
                                </div>
                                <div @click="changeNoneState('informationState',true)" v-else class="openhide">
                                    <img :src="grayblock" alt="">
                                    <p>展开</p>
                                </div>
                            </div>
                            <div v-if="informationState" class="block_right2_end">
                                <div style="margin-bottom: 0px;" class="block_right2_end_main">
                                    <div class="block_right2_end_main_middle">
                                        <div class="main_middle_single">
                                            <p>{{informationDesc}}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal v-model="outlineModel" footer-hide width="960" title="查看提纲">
                <caseOutline v-if="outlineModel" ref="outline" :outlinesee="true" :dragcanvas="true" />
            </Modal>
            <div v-show="activePane =='name3'">
                <caseOutline v-if="activePane =='name3'" ref="outline" :outlinesee="true" :dragcanvas="true" />
            </div>
            <showModdal ref="showmodal" :windowdate="windowdate" :teacherhead="headerData.img_url" :patienthead="caseData.patient_head_portrait_url"></showModdal>
        </div>
    </div>
</template>

<script>
    import error17 from "assets/images/reports/error17.png"
    import error18 from "assets/images/reports/error18.png"
    import error20 from "assets/images/reports/error20.png"
    import info17 from "assets/images/reports/info17.png"
    import info18 from "assets/images/reports/info18.png"
    import info20 from "assets/images/reports/info20.png"
    import score17 from "assets/images/reports/score17.png"
    import score18 from "assets/images/reports/score18.png"
    import score20 from "assets/images/reports/score20.png"
    import open from "assets/images/reports/open.png"
    import hide from "assets/images/reports/hide.png"
    import grayblock from "assets/images/reports/grayblock.png"
    import grayhide from "assets/images/reports/grayhide.png"
    import message1 from "assets/images/reports/message1.png"
    import message2 from "assets/images/reports/message2.png"
    import message3 from "assets/images/reports/message3.png"
    import message4 from "assets/images/reports/message4.png"
    import whiteopen from "assets/images/reports/whiteopen.png"
    import whitehide from "assets/images/reports/whitehide.png"
    import { postData } from "@/api/postData";
    import { getData } from "@/api/data";
    import caseOutline from "_c/case-outline";
    import showModdal from "./showModal"
    export default {
        name: 'view-reports-new',
        components: { caseOutline,showModdal },
        data() {
            return {
                error17,
                error18,
                error20,
                info17,
                info18,
                info20,
                score17,
                score18,
                score20,
                open,
                hide,
                grayblock,
                grayhide,
                message1,
                message2,
                message3,
                message4,
                whiteopen,
                whitehide,
                routeid:parseInt(this.$route.query.id),
                activePane:'name1',
                outlineModel:false,
                windowdate:{},
                mainDiagnostic:{
                    titleState:false,//题目展开收起状态 true题目展开 false题目收起
                    answerState:false,//答案展开收起状态 同上
                    titleType:1,
                    name:'',
                    support1:[],
                    support1none:[],
                    support2:[],
                    support2none:[],
                    support3:[],
                    support3none:[],
                    interpretation:''
                },
                mainDiagnosticNone:{
                        titleState:false,//题目展开收起状态 true题目展开 false题目收起
                        name:'',
                        supportList:[],
                        interpretation:''
                },
                secondDiagnostic:[],
                secondDiagnosticNone:[
                    // {
                    //     titleState:false,//题目展开收起状态 true题目展开 false题目收起
                    //     name:'细菌性脑膜炎',
                    //     supportList:[['你哪里不舒服？','发烧多久了？最高到多少度？','有体温正常的时候吗？体温波动有什么规律没有？'],['左上臂','右上臂'],['血红蛋白']],
                    //     interpretation:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。'
                    // },
                    // {
                    //     titleState:false,//题目展开收起状态 true题目展开 false题目收起
                    //     name:'细菌性脑膜炎',
                    //     supportList:[['你哪里不舒服？','发烧多久了？最高到多少度？','有体温正常的时候吗？体温波动有什么规律没有？'],['左上臂','右上臂'],['血红蛋白']],
                    //     interpretation:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。'
                    // }
                ],
                secondShowNone:true,
                thirdDiagnostic:[],
                thirdDiagnosticNone:[
                    // {
                    //     titleState:false,//题目展开收起状态 true题目展开 false题目收起
                    //     name:'细菌性脑膜炎',
                    //     supportList:[['你哪里不舒服？','发烧多久了？最高到多少度？','有体温正常的时候吗？体温波动有什么规律没有？'],['面']],
                    //     ruloutList:[['你哪里不舒服？','发烧多久了？最高到多少度？','有体温正常的时候吗？体温波动有什么规律没有？'],['皮肤']],
                    //     interpretation:''
                    // }
                ],
                thirdShowNone:true,
                treatmentList:[
                    // {
                    //     titleState:false,
                    //     answerState:false,
                    //     titleType:1,
                    //     name:'【西药】利巴韦林',
                    //     listMain:[
                    //         {
                    //             title:'药物用法',
                    //             name:'静脉注射'
                    //         },
                    //         {
                    //             title:'药物剂量',
                    //             name:'250mg'
                    //         },
                    //         {
                    //             title:'时间间隔',
                    //             name:'qb'
                    //         },
                    //         {
                    //             title:'应用理由',
                    //             name:'疗程10-14天。患者为病毒性脑膜炎，需要广谱抗病毒治疗'
                    //         }
                    //     ],
                    //     listNoneMain:[
                    //          {
                    //             title:'药物用法',
                    //             name:'静脉注射'
                    //         },
                    //         {
                    //             title:'药物剂量',
                    //             name:'250mg'
                    //         },
                    //         {
                    //             title:'时间间隔',
                    //             name:'qb'
                    //         },
                    //         {
                    //             title:'应用理由',
                    //             name:'疗程10-14天。患者为病毒性脑膜炎，需要广谱抗病毒治疗'
                    //         }
                    //     ],
                    //     interpretation:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。'
                    // },
                    // {
                    //     titleState:false,
                    //     answerState:false,
                    //     titleType:3,
                    //     name:'【西药】卡前列腺素',
                    //     listMain:[
                    //         {
                    //             title:'药物用法',
                    //             name:'静脉注射'
                    //         },
                    //         {
                    //             title:'药物剂量',
                    //             name:'250mg'
                    //         },
                    //         {
                    //             title:'时间间隔',
                    //             name:'qb'
                    //         },
                    //         {
                    //             title:'应用理由',
                    //             name:'疗程10-14天。患者为病毒性脑膜炎，需要广谱抗病毒治疗'
                    //         }
                    //     ],
                    //     listNoneMain:[],
                    //     interpretation:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。'
                    // },
                    // {
                    //     titleState:false,
                    //     answerState:false,
                    //     titleType:1,
                    //     name:'【手术】徒手剥离胎盘术',
                    //     listMain:[
                    //         {
                    //             title:'应用理由',
                    //             name:'疗程10-14天。患者为病毒性脑膜炎，需要广谱抗病毒治疗'
                    //         }
                    //     ],
                    //     listNoneMain:[
                    //         {
                    //             title:'应用理由',
                    //             name:'疗程10-14天。患者为病毒性脑膜炎，需要广谱抗病毒治疗'
                    //         }
                    //     ],
                    //     interpretation:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。'
                    // },
                    // {
                    //     titleState:false,
                    //     answerState:false,
                    //     titleType:1,
                    //     name:'【护理】一级护理',
                    //     listMain:[
                    //         {
                    //             title:'应用理由',
                    //             name:'疗程10-14天。患者为病毒性脑膜炎，需要广谱抗病毒治疗'
                    //         }
                    //     ],
                    //     listNoneMain:[
                    //         {
                    //             title:'应用理由',
                    //             name:'疗程10-14天。患者为病毒性脑膜炎，需要广谱抗病毒治疗'
                    //         }
                    //     ],
                    //     interpretation:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。'
                    // }
                ],
                treatmentDesc:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。',
                treatmentNoneList:[],
                treatmentShowNode:true,
                informationList:[
                    {
                        name:'问诊',
                        titleState:false,
                        answerState:false,
                        listMain:[],
                        listNoneMain:[],
                        interpretation:''
                    },
                    {
                        name:'体格检查',
                        titleState:false,
                        answerState:false,
                        listMain:[],
                        listNoneMain:[],
                        interpretation:''
                    },
                    {
                        name:'辅助检查',
                        titleState:false,
                        answerState:false,
                        listMain:[],
                        listNoneMain:[],
                        interpretation:''
                    }
                ],
                informationDesc:'主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容，主要诊断的解读分析内容。',
                informationState:false,
                headerData:{},
                countData:{},
                caseData:{}  
            }
        },
        methods: {
            changeCaseType(data,type){
                switch (type) {
                    case 'agetype':
                        if (data == 1) {
                            return "岁"
                        }else if(data == 2){
                            return "月"
                        }else if(data == 3){
                            return "周"
                        }else{
                            return "日"
                        }
                    break;
                    case 'status':
                        if (data == 1) {
                            return "已婚"
                        }else if(data == 2){
                            return "未婚"
                        }else if(data == 3){
                            return "离异"
                        }
                    break;
                    case 'representor':
                        if (data == 1) {
                            return "本人"
                        }else if(data == 2){
                            return "家属"
                        }
                    break;
                    default:
                        return data
                    break;
                }
            },
            showWind(content){
                console.log(content);
                if (content.type) {
                    content.result_media_type = content.type
                }    
                //问诊
                if(content.source_type ==1){
                    
                    postData('v1/case/getInquireDetail',{inquire_id:content.relation_id,lx_case_diagnosis_id:this.routeid}).then(res => {
                        this.windowdate = res.data
                        this.$refs.showmodal.showModals()
                    })
                }else if(content.source_type ==2){
                    postData('v1/case/getPhysicalDetail',{physical_id:content.relation_id,lx_case_diagnosis_id:this.routeid}).then(res => {
                        this.windowdate = res.data
                        this.$refs.showmodal.showModals()
                    })
                }else if(content.source_type ==3){
                    postData('v1/case/getAssistantDetail',{assistant_id:content.relation_id,lx_case_diagnosis_id:this.routeid}).then(res => {
                        this.windowdate = res.data
                        this.$refs.showmodal.showModals()
                    })
                }
                // if (content.caer_id) {
                //     postData('v2/case/getAssistantExplain',{id:content.caer_id}).then(res => {
                //         content.explain = res.data.explain
                //         this.windowdate = content
                //         this.$refs.showmodal.showModals()
                //     })
                // }else if(content.question){
                //     postData('v2/case/getInquireExplain',{id:content.id}).then(res => {
                //         content.explain = res.data.explain
                //         this.windowdate = content
                //         this.$refs.showmodal.showModals()
                //     })
                // }else{
                //     postData('v2/case/getAssistantExplain',{id:content.id}).then(res => {
                //         content.explain = res.data.explain
                //         this.windowdate = content
                //         this.$refs.showmodal.showModals()
                //     })
                // }
            },
            changeAnswerState(name,state,index){
                if (index == 0 || index) {
                    this[name][index].answerState = state
                    // this.changeTitleState(name,state,index)
                } else {
                    this[name].answerState  = state
                    // this.changeTitleState(name,state)
                }
            },
            changeTitleState(name,state,index){
                if (index == 0 || index) {
                    this[name][index].titleState = state
                } else {
                    this[name].titleState = state
                }
            },
            changeNoneState(name,state){
                this[name] = state
            },
            changeTab(name){
                this.activePane = name
                if (name == 'name3') {
                    this.getCaseInfo()
                }
            },
            checkOutline(){
                this.outlineModel = !this.outlineModel
                this.getCaseInfo()
            },
            getCaseInfo(){
                postData('/v1/case/getOutline',{case_id:this.routeid}).then(res => {
                    if (res.data.outline) {
                        let node_info_list = res;
                        let oulin_data = JSON.parse(res.data.outline);
                        this.setData(node_info_list, oulin_data); 
                    }
                })
            },
            getD(){
                this.getCaseInfo()
                postData('/v1/case/getDiagnoseByAnswerPage',{lx_case_diagnosis_id:this.routeid}).then(res => {
                    res.data.diagnose.forEach(element => {
                        //主要诊断
                        if (element.type == 1) {
                            this.mainDiagnostic.name = element.element_name
                            this.mainDiagnostic.titleType = element.case_element_id ? 1 : 0
                            this.mainDiagnostic.interpretation = element.explain
                            // type 1 支持依据  2 排除依据
                            element.basis.forEach(element2 => {
                                if (element2.source_type == 1 && element2.type == 1) {
                                    this.mainDiagnostic.support1.push({
                                        title:element2.title,
                                        content:'',
                                        // type:element2.is_right == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                        type:element2.is_right,
                                        area:element2.is_right,
                                        relation_id:element2.relation_id,
                                        source_type:element2.source_type
                                    })   
                                }
                                if (element2.source_type == 2 && element2.type == 1) {
                                    this.mainDiagnostic.support2.push({
                                        title:element2.title,
                                        content:'',
                                        // type:element2.is_right == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                        type:element2.is_right,
                                        area:element2.is_right,
                                        relation_id:element2.relation_id,
                                        source_type:element2.source_type
                                    })  
                                }
                                if (element2.source_type == 3 && element2.type == 1) {
                                    this.mainDiagnostic.support3.push({
                                        title:element2.title,
                                        content:'',
                                        // type:element2.is_right == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                        type:element2.is_right,
                                        area:element2.is_right,
                                        relation_id:element2.relation_id,
                                        source_type:element2.source_type
                                    }) 
                                }
                            });
                            let talk = []
                            let physical = []
                            let assistant = []
                            element.miss_basis.forEach(element3 => {
                                if (element3.source_type == 1 && element3.type == 2) {
                                   talk.push(element3.title)
                                }
                                if (element3.source_type == 2 && element3.type == 2) {
                                   physical.push(element3.title)
                                }
                                if (element3.source_type == 3 && element3.type == 2) {
                                   assistant.push(element3.title)
                                }
                            });
                            this.mainDiagnostic.support1none = talk
                            this.mainDiagnostic.support2none = physical
                            this.mainDiagnostic.support3none = assistant
                        }
                        //次要诊断
                        if (element.type == 2) {
                            let add1 = []
                            let add2 = []
                            let add3 = []
                            let add1none = []
                            let add2none = []
                            let add3none = []
                            element.basis.forEach(element2 => {
                                if (element2.source_type == 1 && element2.type == 1) {
                                     add1.push({
                                        title:element2.title,
                                        content:'',
                                        // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                        type:element2.is_right,
                                        area:element2.is_right,
                                        relation_id:element2.relation_id,
                                        source_type:element2.source_type
                                    })
                                }
                                if (element2.source_type == 2 && element2.type == 1) {
                                     add2.push({
                                        title:element2.title,
                                        content:'',
                                        // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                        type:element2.is_right,
                                        area:element2.is_right,
                                        relation_id:element2.relation_id,
                                        source_type:element2.source_type
                                    })
                                }
                                if (element2.source_type == 3 && element2.type == 1) {
                                     add3.push({
                                        title:element2.title,
                                        content:'',
                                        // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                        type:element2.is_right,
                                        area:element2.is_right,
                                        relation_id:element2.relation_id,
                                        source_type:element2.source_type
                                    })
                                }
                            })
                            let talk = []
                            let physical = []
                            let assistant = []
                            element.miss_basis.forEach(element3 => {
                                if (element3.source_type == 1 && element3.type == 2) {
                                   talk.push(element3.title)
                                }
                                if (element3.source_type == 2 && element3.type == 2) {
                                   physical.push(element3.title)
                                }
                                if (element3.source_type == 3 && element3.type == 2) {
                                   assistant.push(element3.title)
                                }
                            });
                            add1none = talk
                            add2none = physical
                            add3none = assistant
                            this.secondDiagnostic.push({
                                titleState:false,
                                answerState:false,
                                titleType:element.case_diagnose_id ? 1 : 0,
                                name:element.element_name,
                                support1:add1,
                                support1none:add1none,
                                support2:add2,
                                support2none:add2none,
                                support3:add3,
                                support3none:add3none,
                                interpretation:element.explain
                            })
                        }
                        //鉴别诊断
                        if (element.type == 3) {
                            let ass1 = []
                            let ass2 = []
                            let ass3 = []
                            let ass1none = []
                            let ass2none = []
                            let ass3none = []
                            let rule1 = []
                            let rule2 = []
                            let rule3 = []
                            let rule1none = []
                            let rule2none = []
                            let rule3none = []
                            element.basis.forEach(element2 => {
                                if (element2.source_type == 1) {
                                    if (element2.type == 1) {
                                        ass1.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right,
                                            relation_id:element2.relation_id,
                                            source_type:element2.source_type
                                        })
                                    }else{
                                        rule1.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right,
                                            relation_id:element2.relation_id,
                                            source_type:element2.source_type
                                        })
                                    }
                                }
                                if (element2.source_type == 2) {
                                    if (element2.type == 1) {
                                        ass2.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right,
                                            relation_id:element2.relation_id,
                                            source_type:element2.source_type
                                        })
                                    }else{
                                        rule2.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right,
                                            relation_id:element2.relation_id,
                                            source_type:element2.source_type
                                        })
                                    }
                                }
                                if (element2.source_type == 3) {
                                    if (element2.type == 1) {
                                        ass3.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right,
                                            relation_id:element2.relation_id,
                                            source_type:element2.source_type
                                        })
                                    }else{
                                        rule3.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right,
                                            relation_id:element2.relation_id,
                                            source_type:element2.source_type
                                        })
                                    }
                                }
                            })
                            element.miss_basis.forEach(element2 => {
                                if (element2.source_type == 1) {
                                    if (element2.type == 1) {
                                        ass1none.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right
                                        })
                                    }else{
                                        rule1none.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right
                                        })
                                    }
                                }
                                if (element2.source_type == 2) {
                                    if (element2.type == 1) {
                                        ass2none.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right
                                        })
                                    }else{
                                        rule2none.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right
                                        })
                                    }
                                }
                                if (element2.source_type == 3) {
                                    if (element2.type == 1) {
                                        ass3none.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right
                                        })
                                    }else{
                                        rule3none.push({
                                            title:element2.title,
                                            content:'',
                                            // type:element2.right_state == 1 ? 1 : element2.item_type == 3 ? 3 : 2,
                                            type:element2.is_right,
                                            area:element2.is_right
                                        })
                                    }
                                }
                            })
                            // ass1none = element.missed_supporting_basis_list.talk
                            // ass2none = element.missed_supporting_basis_list.physical
                            // ass3none = element.missed_supporting_basis_list.assistant
                            // rule1none = element.missed_no_supporting_basis_list.talk
                            // rule2none = element.missed_no_supporting_basis_list.physical
                            // rule3none = element.missed_no_supporting_basis_list.assistant
                            this.thirdDiagnostic.push({
                                titleState:false,
                                answerState:false,
                                titleType:element.case_diagnose_id ? 1 : 0,
                                name:element.element_name,
                                support1:ass1,
                                support1none:ass1none,
                                support2:ass2,
                                support2none:ass2none,
                                support3:ass3,
                                support3none:ass3none,
                                ruleout1:rule1,
                                ruleout1none:rule1none,
                                ruleout2:rule2,
                                ruleout2none:rule2none,
                                ruleout3:rule3,
                                ruleout3none:rule3none,
                                interpretation:element.interpretation
                            })
                        }
                    });
                    res.data.miss_main.forEach(element => {
                        let list = [[],[],[]]
                        if (element.basis) {
                            element.basis.forEach(element2 => {
                                if (element2.type == 1) {
                                    if (element2.source_type == 1) {
                                        list[0].push(element2.title)
                                    }
                                    if (element2.source_type == 2) {
                                        list[1].push(element2.title)
                                    }
                                    if (element2.source_type == 3) {
                                        list[2].push(element2.title)
                                    }
                                }
                            });
                        }
                        this.mainDiagnosticNone = {
                            titleState:false,//题目展开收起状态 true题目展开 false题目收起
                            name:element.case_element_name,
                            supportList:list,
                            interpretation:element.explain
                        } 
                    });
                    res.data.miss_secondary.forEach(element => {
                        let list = [[],[],[]]
                        if (element.basis) {
                            element.basis.forEach(element2 => {
                                if (element2.type == 1) {
                                    if (element2.source_type == 1) {
                                        list[0].push(element2.title)
                                    }
                                    if (element2.source_type == 2) {
                                        list[1].push(element2.title)
                                    }
                                    if (element2.source_type == 3) {
                                        list[2].push(element2.title)
                                    }
                                }
                            });
                        }
                        this.secondDiagnosticNone.push({
                            titleState:false,//题目展开收起状态 true题目展开 false题目收起
                            name:element.case_element_name,
                            supportList:list,
                            interpretation:element.explain
                        })
                    });
                    res.data.miss_identify.forEach(element => {
                         let list = [[],[],[]]
                        let listnone = [[],[],[]]
                        if (element.basis) {
                            element.basis.forEach(element2 => {
                                if (element2.type == 1) {
                                    if (element2.source_type == 1) {
                                        list[0].push(element2.title)
                                    }
                                    if (element2.source_type == 2) {
                                        list[1].push(element2.title)
                                    }
                                    if (element2.source_type == 3) {
                                        list[2].push(element2.title)
                                    }
                                }else{
                                    if (element2.source_type == 1) {
                                        listnone[0].push(element2.title)
                                    }
                                    if (element2.source_type == 2) {
                                        listnone[1].push(element2.title)
                                    }
                                    if (element2.source_type == 3) {
                                        listnone[2].push(element2.title)
                                    }
                                }
                            });
                        }
                        this.thirdDiagnosticNone.push({
                            titleState:false,//题目展开收起状态 true题目展开 false题目收起
                            name:element.case_element_name,
                            supportList:list,
                            ruloutList:listnone,
                            interpretation:element.explain
                        })
                    })
                    console.log(this.mainDiagnostic);
                })
                postData('v1/exercise/getExerciseInfo',{lx_case_diagnosis_id:this.routeid}).then(res => {
                    this.headerData = res.data
                    this.headerData.img_url = JSON.parse(localStorage.getItem('USERINFO')).img_url
                    this.headerData.realname = JSON.parse(localStorage.getItem('USERINFO')).realname
                    // console.log(JSON.parse(localStorage.getItem('USERINFO')))
                    postData('/v1/case/getInfo',{case_id:res.data.case_id}).then(res2 => {
                        this.caseData = res2.data
                        this.informationDesc = res2.data.summary
                    })
                })
                // postData('exercise/getMockDiagnosis',{id:this.routeid}).then(res => {
                //     this.countData = res.data
                //     this.countData.score = this.$route.query.score || 0
                // })
                postData('/v1/case/getTreatmentByAnswerPage',{lx_case_diagnosis_id:this.routeid}).then(res => {
                    let treat = res.data.treatment
                    // 处置原则
                    this.treatmentDesc = res.data.treatment_principle
                    if (treat.nursing.length) {
                        treat.nursing.forEach((element,index) => {
                            this.treatmentList.push(
                                {
                                    titleState:false,
                                    answerState:false,
                                    titleType:1,
                                    name:'【护理】' + element.answer.nursing_level_name,
                                    listMain:[
                                        {
                                            title:'应用理由',
                                            name:element.reason_for_using
                                        },
                                        {
                                            title:'护理常规',
                                            name:element.routine
                                        },
                                        {
                                            title:'体位',
                                            name:element.position_name
                                        }
                                    ],
                                    listNoneMain:[
                                        {
                                            title:'应用理由',
                                            name:element.answer.reason_for_using
                                        },
                                        {
                                            title:'护理常规',
                                            name:element.answer.routine
                                        },
                                        {
                                            title:'体位',
                                            name:element.answer.position_name
                                        }
                                    ],
                                    interpretation:element.answer.explain
                                }
                            )
                            element.diet_ids.forEach((element2,index2) => {
                                this.treatmentList[index].listMain.push({
                                    title:'膳食' + (index2+1),
                                    name:element2.name
                                })
                            });
                            element.item_ids.forEach((element2,index2) => {
                                this.treatmentList[index].listMain.push({
                                    title:'护理项目' + (index2+1),
                                    name:element2.name
                                })
                            });
                            element.manipulations.forEach((element2,index2) => {
                                this.treatmentList[index].listMain.push({
                                    title:'操作' + (index2+1),
                                    name:element2.name
                                })
                            });
                            element.answer.diet_ids.forEach((element2,index2) => {
                                this.treatmentList[index].listNoneMain.push({
                                    title:'膳食' + (index2+1),
                                    name:element2.name
                                })
                            });
                            element.answer.item_ids.forEach((element2,index2) => {
                                this.treatmentList[index].listNoneMain.push({
                                    title:'护理项目' + (index2+1),
                                    name:element2.name
                                })
                            });
                            element.answer.manipulations.forEach((element2,index2) => {
                                this.treatmentList[index].listNoneMain.push({
                                    title:'操作' + (index2+1),
                                    name:element2.name
                                })
                            });
                        })
                    }
                    if (treat.operation.length) {
                        treat.operation.forEach(element => {
                            console.log(treat.operation)
                            this.treatmentList.push(
                                {
                                    titleState:false,
                                    answerState:false,
                                    titleType:1,
                                    name:'【手术】' + element[0].operation,
                                    listMain:[
                                        {
                                            title:'应用理由',
                                            name:element.reason_for_using
                                        }
                                    ],
                                    listNoneMain:[
                                        {
                                            title:'应用理由',
                                            name:element.answer.reason_for_using
                                        }
                                    ],
                                    interpretation:element.answer.explain
                                }
                            )
                        });
                    }
                    if (treat.medicine.length) {
                        treat.medicine.forEach(element => {
                            this.treatmentList.push(
                                {
                                    titleState:false,
                                    answerState:false,
                                    titleType:1,
                                    name:'【药物】' + element.answer.name,
                                    listMain:[
                                        {
                                            title:'药物用法',
                                            name:element.usage_name
                                        },
                                        {
                                            title:'药物剂量',
                                            name:element.dosage
                                        },
                                        {
                                            title:'时间间隔',
                                            name:element.frequency_name
                                        },
                                        {
                                            title:'应用理由',
                                            name:element.reason_for_using
                                        }
                                    ],
                                    listNoneMain:[
                                        {
                                            title:'药物用法',
                                            name:element.answer.usage_name
                                        },
                                        {
                                            title:'药物剂量',
                                            name:element.answer.dosage
                                        },
                                        {
                                            title:'时间间隔',
                                            name:element.answer.frequency_name
                                        },
                                        {
                                            title:'应用理由',
                                            name:element.answer.reason_for_using
                                        }
                                    ],
                                    interpretation:element.answer.explain
                                }
                            )
                        });
                    }
                    let treatNone = res.data.miss_treatment
                    if (treatNone.nursing.length) {
                        treatNone.nursing.forEach((element,index) => {
                            this.treatmentNoneList.push(
                                {
                                    titleState:false,
                                    answerState:false,
                                    titleType:1,
                                    name:'【护理】' + element.nursing_level_id,
                                    listMain:[
                                        {
                                            title:'应用理由',
                                            name:element.reason_for_using
                                        },
                                        {
                                            title:'护理常规',
                                            name:element.routine
                                        },
                                        {
                                            title:'体位',
                                            name:element.position_name
                                        }
                                    ],
                                    listNoneMain:[],
                                    interpretation:element.answer.explain
                                }
                            )
                            element.diet_ids.forEach((element2,index2) => {
                                this.treatmentNoneList[index].listMain.push({
                                    title:'膳食' + (index2+1),
                                    name:element2.name
                                })
                            });
                            element.item_ids.forEach((element2,index2) => {
                                this.treatmentNoneList[index].listMain.push({
                                    title:'护理项目' + (index2+1),
                                    name:element2.name
                                })
                            });
                            element.manipulations.forEach((element2,index2) => {
                                this.treatmentNoneList[index].listMain.push({
                                    title:'操作' + (index2+1),
                                    name:element2.name
                                })
                            });
                        })
                    }
                    if (treatNone.operation.length) {
                        treatNone.operation.forEach(element => {
                            this.treatmentNoneList.push(
                                {
                                    titleState:false,
                                    answerState:false,
                                    titleType:1,
                                    name:'【手术】' + element.nursing_level_id,
                                    listMain:[
                                        {
                                            title:'应用理由',
                                            name:element.reason_for_using
                                        }
                                    ],
                                    listNoneMain:[],
                                    interpretation:element.explain
                                }
                            )
                        });
                    }
                    if (treatNone.medicine.length) {
                        treatNone.medicine.forEach(element => {
                            this.treatmentNoneList.push(
                                {
                                    titleState:false,
                                    answerState:false,
                                    titleType:1,
                                    name:'【药物】' + element.name,
                                    listMain:[
                                        {
                                            title:'药物用法',
                                            name:element.usage_name
                                        },
                                        {
                                            title:'药物剂量',
                                            name:element.dosage
                                        },
                                        {
                                            title:'时间间隔',
                                            name:element.frequency_name
                                        },
                                        {
                                            title:'应用理由',
                                            name:element.reason_for_using
                                        }
                                    ],
                                    listNoneMain:[],
                                    interpretation:element.explain
                                }
                            )
                        });
                    }
                })
                postData('/v1/case/getCollectByAnswerPage',{lx_case_diagnosis_id:this.routeid}).then(res => {
                    this.informationList[0].interpretation = res.data.inquire_unscramble
                    this.informationList[1].interpretation = res.data.physical_unscramble
                    this.informationList[2].interpretation = res.data.assist_unscramble
                    res.data.inquire.forEach(element => {
                        this.informationList[0].listMain.push({
                            area: element.answer.item_type !== 1 ? false : true,
                            title: element.answer.question,
                            type: element.answer.item_type,
                        })
                    });
                    res.data.physical.forEach(element => {
                        this.informationList[1].listMain.push({
                            area: element.answer.item_type !== 1 ? false : true,
                            title: element.answer.name,
                            type: element.answer.item_type,
                        })
                    });
                    res.data.assistant.forEach(element => {
                        this.informationList[2].listMain.push({
                            area: element.answer.item_type !== 1 ? false : true,
                            title: element.answer.name,
                            type: element.answer.item_type,
                        })
                    });
                    res.data.miss_inquire.forEach(element => {
                        this.informationList[0].listNoneMain.push(element.question)
                    });
                    res.data.miss_physical.forEach(element => {
                        this.informationList[1].listNoneMain.push(element.name)
                    });
                    res.data.miss_assistant.forEach(element => {
                        this.informationList[2].listNoneMain.push(element.name)
                    });
                    console.log(this.informationList,'wsq');
                })
            },
            /**
             * data 节点标记数据
             * graph 原始提纲数据
             * 此处 设置 组合节点 每个 child_shape 的 element_or_illness_id element_type
             * 每个 child_shape 的 tag 的 element_or_illness_id element_type
             */
            setData(data, graph) {
                for (const key in data) {
                    if (data.hasOwnProperty(key)) {
                        let element = data[key];
                        let filter = [];
                        if (Array.isArray(element)) {
                            element.forEach((child, child_idx) => {
                                // 处理 illness
                                if (child.illness_name && child.type) {
                                    filter.push(child);
                                }
                                // 处理 elements
                                if (child.element_name && child.shwo_state) {
                                    filter.push(child);
                                }
                            });
                            data[key] = filter;
                        }
                    }
                }
                graph.nodes.map((item) => {
                    for (let i in data) {
                        if (item.id == i) {
                            console.log(i);
                            if (item.children && item.children.length > 0) {
                                item.children.forEach((child) => {
                                    child.right_state = -1;
                                    data[i].forEach((d) => {
                                        if (child.child_shape_id == d.child_shape_id) {
                                            child.element_type = d.type;
                                            child.element_or_illness_id = d.id;
                                            child.right_state = +d.right_state;
                                            child.tags.push({
                                            type: d.type,
                                            label: d.element_name || d.illness_name,
                                            files: [],
                                            id: d.id,
                                            });
                                        }
                                    });
                                });
                            } else {
                            data[i].forEach((d) => {
                                if (d.parent_node_id === item.id) {
                                    item.tags.push({
                                        type: d.type,
                                        label: item.label,
                                        files: [],
                                        id: d.id,
                                    });
                                }
                            });
                            }
                        }
                    }
                });
                if (this.$refs.outline && this.$refs.outline.data) {
                    this.$refs.outline.data = graph;
                    this.$refs.outline.graph.read(graph);
                    this.$refs.outline.updateCanvasSize(); 
                }
            
            }
        },
        mounted() {
            this.getD()
        }
    }
</script>

<style lang="less" scoped>
    .reports_main{
        width: 100%;
        background: #ffffff;
        .reports_main_top{
            width: 100%;
            height: 150px;
            background: url("../../../assets/images/reports/back.png");
            background-size: 100%;
            display: flex;
            align-items: center;
            .reports_main_top_left{
                margin-left: 100px;
                display: flex;
                align-items: center;
                position: relative;
                .block{
                    width: 140px;
                    height: 140px;
                }
                img{
                    width: 140px;
                    height: 140px;
                    border-radius: 50%;
                    position: absolute;
                    top: 50px;
                }
                .single_right{
                    margin-left: 30px;
                    .right_top{
                        font-family: PingFangSC-Medium;
                        font-size: 24px;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        margin-bottom: 20px;
                    }
                    .right_bottom{
                        display: flex;
                        align-items: center;
                        span{
                            font-family: PingFangSC-Regular;
                            font-size: 12px;
                            color: #9397AD;
                            letter-spacing: 0;
                        }
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 12px;
                            color: #FFFFFF;
                            letter-spacing: 0;
                            margin-right: 30px;
                        }
                    }
                }
            }
            .reports_main_top_right{
                display: flex;
                align-items: center;
                margin-left: auto;
                margin-right: 90px;
                .right_single{
                    margin-left: 40px;
                   .right_single_top{
                       display: flex;
                       align-items: center;
                       span{
                            font-family: PingFangSC-Medium;
                            font-size: 28px;
                            color: #E45800;
                            letter-spacing: 0;
                       }
                       p{
                            font-family: PingFangSC-Regular;
                            font-size: 14px;
                            color: #FFFFFF;
                            letter-spacing: 0;
                       }
                   }
                   .right_single_bottom{
                        font-family: PingFangSC-Regular;
                        font-size: 14px;
                        color: #FFFFFF;
                        letter-spacing: 0;
                        margin-top: 15px;
                        text-align: center;
                   }
                }
            }
        }
        .reports_main_middle{
            margin-top: 35px;
            margin-left: 138px;
            margin-right: 101px;
            margin-bottom: 75px;
            .middle_top{
                display: flex;
                align-items: center;
                border-bottom: 1px solid #F0F0F7;
                width: 95%;
                padding-bottom: 10px;
                position: relative;
                margin-left: auto;
                .middle_top_left{
                    display: flex;
                    align-items: center;
                    .left_block{
                        // position: relative;
                        margin-left: 50px;
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #333333;
                            letter-spacing: 0;
                            cursor: pointer;
                            text-align: center;
                            width: 80px;
                        }
                        .block{
                            width: 80px;
                            height: 3px;
                            background: #4098FF;
                            border-radius: 3px;
                            border-radius: 1.5px;
                            position: absolute;
                            bottom: 0;
                        }
                    }
                }
                .middle_top_right{
                    display: flex;
                    align-items: center;
                    margin-left: auto;
                    .right_block{
                        display: flex;
                        align-items: center;
                        img{
                            width: 17px;
                            height: 17px;
                            margin-right: 5px;
                            margin-left: 10px;
                        }
                        .block{
                            width: 17px;
                            height: 17px;
                            margin-right: 5px;
                            margin-left: 10px;
                            border-radius: 50%;
                        }
                    }
                }
            }
            .middle_main{
                margin-top: 20.5px;
                .middle_main_block{
                    display: flex;
                    align-items: flex-start;
                    margin-bottom: 20px;
                    position: relative;
                    .block_left{
                        height: 100%;
                        position: absolute;
                        width: 65px;
                        overflow: hidden;
                        .block_left_img{
                            position: relative;
                            .imgmain{
                                width: 50px;
                                height: 50px;
                                display: block;
                                margin: 0 auto;
                            }
                            .imginfo{
                                width: 18px;
                                height: 18px;
                                position: absolute;
                                left: 0;
                                right: 0;
                                bottom: -6px;
                                margin: auto;
                                cursor: pointer;
                            }
                        }
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #4098FF;
                            letter-spacing: 0;
                            text-align: center;
                            margin-top: 5px;
                        }
                        .line{
                            height: 100%;
                            width: 1px;
                            background: rgba(158, 203, 255, 0.8);
                            margin: 10px auto;
                        }
                        .point{
                            width: 12px;
                            height: 12px;
                            background: #4098FF;
                            border-radius: 50%;
                            position: absolute;
                            bottom: 0;
                            left: 0;
                            right: 0;
                            margin: auto;
                        }
                    }
                    .middle_center{
                        width: 95%;
                        background: #FFFFFF; 
                        box-shadow: 0 0 8px 0 rgba(64,152,255,0.25);
                        border-radius: 8px;
                        border-radius: 8px;
                        margin-left: auto;
                    }
                    .openhide{
                        display: flex;
                        align-items: center;
                        margin-left: auto;
                        cursor: pointer;
                        img{
                            width: 18px;
                            height: 18px;
                            margin-right: 5px;
                        }
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #9397AD;
                            letter-spacing: 0;
                            text-align: justify;
                        }
                    }
                    .block_right2{
                        width: 100%;
                        .block_right_single{
                            // padding-bottom: 20px;
                            width: 95%;
                            background: #FFFFFF; 
                            box-shadow: 0 0 8px 0 rgba(64,152,255,0.25);
                            border-radius: 8px;
                            border-radius: 8px;
                            margin-left: auto;
                            margin-bottom: 20px;
                            .block_right_main:last-child{
                                border: none;
                                .block_right_bottom2{
                                    border: none;
                                }
                            }
                            .block_right_main{
                                border-bottom: 5px solid #f0f0f7;
                            }
                        }
                        .block_right_bottom2{
                            padding: 22px 30px;
                            display: flex;
                            align-items: center;
                            .block_info{
                                background: rgba(228, 88, 0, 0.1);
                                border-radius: 12px;
                                border-radius: 12px;
                                p{
                                    font-family: PingFangSC-Regular;
                                    font-size: 16px;
                                    color: #E45800;
                                    letter-spacing: 0;
                                    text-align: justify;
                                    padding-left: 15px;
                                    padding-right: 15px;
                                }
                            }
                            .scoreimg{
                                width: 20px;
                                height: 20px;
                                margin-right: 8px;
                            }
                            .score_title{
                                font-family: PingFangSC-Regular;
                                font-size: 18px;
                                color: #333333;
                                letter-spacing: 0;
                                text-align: justify;
                                margin-right: 20px;
                            }
                            span{
                                font-family: PingFangSC-Regular;
                                font-size: 16px;
                                color: #4098FF;
                                letter-spacing: 0;
                                text-align: justify;
                                margin-right: 15px;
                                cursor: pointer;
                                text-decoration: underline;
                            }
                            
                            .bottom_btn{
                                width: 100%;
                                height: 38px;
                                background: #D05F00;
                                border-radius: 5px;
                                border-radius: 5px;
                                display: flex;
                                align-items: center;
                                cursor: pointer;
                                p{
                                    font-family: PingFangSC-Medium;
                                    font-size: 16px;
                                    color: #FFFFFF;
                                    letter-spacing: 0;
                                    text-align: center;
                                    margin-left: auto;
                                }
                                img{
                                    width: 13px;
                                    margin-right: auto;
                                }
                            }
                        }
                        .block_right2_main{
                            width: 95%;
                            margin-left: auto;
                            background: #FFFFFF;
                            box-shadow: 0 0 5px 0 rgba(64,152,255,0.20);
                            border-radius: 8px;
                            border-radius: 8px;
                            margin-bottom: 20px;
                            // padding-right: 30px;
                            .openhide{
                                margin-right: 30px;
                            }
                        }
                        .block_right2_single{
                            height: 50px;
                            display: flex;
                            align-items: center;
                            .singlt_title{
                                font-family: PingFangSC-Medium;
                                font-size: 18px;
                                color: #333333;
                                letter-spacing: 0;
                                text-align: justify;
                                margin-left: 30px;
                                margin-right: 20px;
                            }
                            span{
                                font-family: PingFangSC-Regular;
                                font-size: 16px;
                                color: #4098FF;
                                letter-spacing: 0;
                                text-align: justify;
                                margin-right: 15px;
                                cursor: pointer;
                                text-decoration: underline;
                            }
                        }
                        .block_right2_end{
                            border-top: 1px solid #F0F0F7;
                            padding-bottom: 20px;
                            .block_right2_end_main{
                                background: #FAFAFD;
                                border-radius: 5px;
                                border-radius: 5px;
                                margin: 20px 30px;
                                margin-bottom: 10px;
                                .block_right2_end_main_middle{
                                    padding: 20px 30px;
                                    .main_middle_single{
                                        display: flex;
                                        align-items: center;
                                        margin-bottom: 15px;
                                        img{
                                            width: 18px;
                                            height: 18px;
                                            margin-right: 20px;
                                        }
                                        p{
                                            font-family: PingFangSC-Regular;
                                            font-size: 16px;
                                            color: #333333;
                                            letter-spacing: 0;
                                        }
                                    }
                                    .main_middle_single:last-child{
                                        margin-bottom: 0;
                                    }
                                }
                            }
                            .block_right2_end_bottom{
                                background: #F4F9FF;
                                border-radius: 5px;
                                border-radius: 5px;
                                margin: 10px 30px;
                                margin-bottom: 0;
                                .block_right2_end_bottom_title{
                                    height: 41.5px;
                                    border-bottom: 1px solid rgba(183, 185, 195, 0.4);
                                    p{
                                        font-family: PingFangSC-Regular;
                                        font-size: 16px;
                                        color: #004CA6;
                                        letter-spacing: 0;
                                        line-height: 41.5px;
                                        margin-left: 30px;
                                    }
                                }
                                .block_right2_end_bottom_desc{
                                    padding: 20px 30px;
                                    p{
                                        font-family: PingFangSC-Regular;
                                        font-size: 16px;
                                        color: #004CA6;
                                        letter-spacing: 0;
                                        line-height: 28px;
                                    }
                                }
                            }
                        }
                    }
                    .block_right_top{
                            height: 50px;
                            border-bottom: 1px solid #f0f0f7;
                            p{
                                font-family: PingFangSC-Medium;
                                font-size: 18px;
                                color: #333333;
                                letter-spacing: 0;
                                text-align: justify;
                                line-height: 50px;
                                margin-left: 30px;
                            }
                        }
                    .block_right{
                        width: 95%;
                        background: #FFFFFF; 
                        box-shadow: 0 0 8px 0 rgba(64,152,255,0.25);
                        border-radius: 8px;
                        border-radius: 8px;
                        margin-left: auto;
                        
                        .block_right_bottom{
                            padding: 20px 30px;
                            .bottom_top{
                                display: flex;
                                align-items: center;
                                margin-bottom: 20px;
                                .bottom_top_left{
                                    background: #EFF7FF;
                                    border-radius: 3px;
                                    border-radius: 3px;
                                    p{
                                        font-family: PingFangSC-Regular;
                                        font-size: 16px;
                                        color: #4098FF;
                                        letter-spacing: 0;
                                        padding: 5px;
                                    }
                                }
                                .bottom_top_right{
                                    font-family: PingFangSC-Medium;
                                    font-size: 18px;
                                    color: #333333;
                                    letter-spacing: 0;
                                    margin-left: 20px;
                                }
                            }
                            .bottom_end{
                                display: flex;
                                align-items: flex-start;
                                img{
                                    width: 80px;
                                    height: 80px;
                                    margin-right: 14px;
                                    border-radius: 5px;
                                }
                                .bottom_end_right{
                                    p{
                                        font-family: PingFangSC-Regular;
                                        font-size: 16px;
                                        color: #333333;
                                        letter-spacing: 0;
                                        margin-right: 20px;
                                    }
                                    .bottom_end_right_top{
                                        display: flex;
                                        align-items: center;
                                        margin-bottom: 10px;
                                    }
                                }
                            }
                        }
                        
                    }
                }
            }
        }
        .block_main{
            margin: 0 30px;
            padding-bottom: 20px;
            .block_main_top{
                background: #FAFAFD;
                border-radius: 5px;
                border-radius: 5px;
                padding-bottom: 20px;
                margin-bottom: 10px;
                .block_main_top_middle{
                    padding-left: 30px;
                    padding-right: 30px;
                    padding-top: 20px;
                    .block_main_top_middle_single{
                        margin-bottom: 15px;
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #333333;
                            letter-spacing: 0;
                            text-align: justify;
                        }
                    }
                    .block_main_top_middle_single:last-child{
                        margin-bottom: 0;
                    }
                }
            }
            .block_main_end{
                background: #F4F9FF;
                border-radius: 5px;
                border-radius: 5px;
                margin-top: 10px;
                .end_title{
                    height: 41.5px;
                    border-bottom: 1px solid rgba(183, 185, 195, 0.4);
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #004CA6;
                        letter-spacing: 0;
                        margin-left: 30px;
                        line-height: 41.5px;
                    }
                }
                .end_main{
                    p{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #004CA6;
                        letter-spacing: 0;
                        line-height: 28px;
                        padding: 20px 30px;
                    }
                }
            }
            .block_main_title{
                height: 41.5px;
                border-bottom: 1px solid rgba(183, 185, 195, 0.4);
                p{
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    color: #333333;
                    letter-spacing: 0;
                    line-height: 41.5px;
                    margin-left: 30px;
                }
            }
            .block_main_middle{
                .middle_single{
                    display: flex;
                    align-items: center;
                    margin-top: 20px;
                    margin-bottom: 20px;
                    img{
                        width: 18px;
                        height: 18px;
                        margin-left: 30px;
                        margin-right: 20px;
                    }
                    .middle_single_type{
                        background: #D3ECFF;
                        border-radius: 9px;
                        border-radius: 9px;
                        width: 40px;
                        height: 18px;
                        margin-right: 10px;
                        p{
                            font-family: PingFangSC-Medium;
                            font-size: 13px;
                            color: #239EFF;
                            letter-spacing: 0.76px;
                            line-height: 14px;
                            text-align: center;
                            line-height: 18px;
                        }
                    }
                    .midlle_single_title{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #333333;
                        letter-spacing: 0;
                        cursor: pointer;
                    }
                }
                
                .middle_single:last-child{
                    margin-bottom: 0;
                }
            }
        }
        .block_right_bottom2_open{
            background: #FCF3ED;
            border-radius: 0 0 8px 8px;
            padding-top: 20px;
            .bottom_btn{
                // width: 100%;
                height: 38px;
                background: #D05F00;
                border-radius: 5px;
                border-radius: 5px;
                display: flex;
                align-items: center;
                cursor: pointer;
                margin: 20px 30px;
                margin-top: 0;
                p{
                    font-family: PingFangSC-Medium;
                    font-size: 16px;
                    color: #FFFFFF;
                    letter-spacing: 0;
                    text-align: center;
                    margin-left: auto;
                }
                img{
                    width: 13px;
                    margin-right: auto;
                }
            }
            .bottom2_open_single{
                // margin: 20px 30px;
                padding: 20px 30px;
                padding-bottom: 15px;
                border-bottom: 5px solid #ffffff;
                .bottom2_open_single_title{
                    display: flex;
                    align-items: center;
                    .open_title_left{
                        display: flex;
                        align-items: center;
                        .block{
                            width: 5px;
                            height: 18px;
                            background: #E45800;
                            margin-right: 10px;
                        }
                        p{
                            font-family: PingFangSC-Medium;
                            font-size: 18px;
                            color: #333333;
                            letter-spacing: 0;
                            text-align: justify;
                        }
                    }
                    span{
                        font-family: PingFangSC-Regular;
                        font-size: 16px;
                        color: #4098FF;
                        letter-spacing: 0;
                        text-align: justify;
                        text-decoration: underline;
                        margin-left: 20px;
                    }
                    .open_title_right{
                        display: flex;
                        align-items: center;
                        margin-left: auto;
                        cursor: pointer;
                        img{
                            width: 18px;
                            height: 18px;
                            margin-right: 5px;
                        }
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #9397AD;
                            letter-spacing: 0;
                            text-align: justify;
                        }
                    }
                }
                .bottom2_open_single_main{
                    margin-top: 20px;
                    .type_title{
                        border-bottom: 1px solid rgba(208, 95, 0, 0.4);
                        padding-bottom: 14.5px;
                        p{
                            font-family: PingFangSC-Medium;
                            font-size: 16px;
                            color: #333333;
                            letter-spacing: 0;
                            margin-left: 15px;
                        }
                    }
                    .bottom2_open_single_main_type1{
                        margin-bottom: 30px;
                        .type1_main{
                            .type1_main_single{
                                display: flex;
                                align-items: center;
                                margin-top: 15px;
                                margin-bottom: 15px;
                                .type1_main_single_left{
                                    width: 40px;
                                    height: 18px;
                                    background: #D3ECFF;
                                    border-radius: 9px;
                                    border-radius: 9px;
                                    margin-left: 15px;
                                    p{
                                        font-family: PingFangSC-Medium;
                                        font-size: 13px;
                                        color: #239EFF;
                                        letter-spacing: 0.76px;
                                        line-height: 18px;
                                        text-align: center;
                                    }
                                }
                                .type1_main_single_right{
                                    font-family: PingFangSC-Regular;
                                    font-size: 16px;
                                    color: #333333;
                                    letter-spacing: 0;
                                    margin-left: 10px;
                                }
                            }
                        }
                    }
                    .bottom2_open_single_main_type2{
                        margin-top: 30px;
                        .type2_main{
                            margin: 15px;
                            margin-bottom: 0;
                            p{
                                font-family: PingFangSC-Regular;
                                font-size: 16px;
                                color: #333333;
                                letter-spacing: 0;
                                line-height: 28px;
                            }
                        }
                    }
                }
            }
            .bottom2_open_single:last-child{
                border: none;
            }
        }
        .middle_none{
                    background: #FCF3ED;
                    border-radius: 5px;
                    border-radius: 5px;
                    margin: 20px 30px;
                    padding-bottom: 15px;
                    margin-bottom: 0;
                    margin-top: 10px;
                    .middle_none_title{
                        display: flex;
                        align-items: center;
                        padding-top: 15px;
                        margin-left: 40px;
                        .block{
                            width: 5px;
                            height: 18px;
                            background: #E45800;
                            margin-right: 10px;
                        }
                        p{
                            font-family: PingFangSC-Medium;
                            font-size: 16px;
                            color: #E45800;
                            letter-spacing: 0;
                        }
                    }
                    .middle_none_main{
                        margin-left: 55px;
                        p{
                            font-family: PingFangSC-Regular;
                            font-size: 16px;
                            color: #333333;
                            letter-spacing: 0;
                            margin-top: 15px;
                            // margin-bottom: 15px;
                        }
                    }
                }
    }
</style>