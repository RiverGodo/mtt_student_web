<template>
    <div class="new-header">
        <div class="back" @click="goBack" v-show="nineStrokesType !== 'exam'">{{backText}}</div>
        <!--头部计时器-->
        <div class="new-header-btn-time">
            <img class="new-header-time-img" :src="clock" alt="" @click="pause" v-show="nineStrokesType !== 'exam'">
            <span class="new-header-time-eassy">{{h}}:{{m}}:{{s}}</span>
            <!--计时器暂停弹窗-->
            <Modal v-model="modalTime" width="400" :styles="{'height': '5rem', 'top': '32.4%'}"
                   :mask-closable='false' :footer-hide="true" :closable="false">
                <div slot="header" class="new-header-time-eassy-title">
                    临床思维训练
                </div>
                <div class="new-header-time-eassy-modal">
                    {{h}}:{{m}}:{{s}}
                </div>
                <div class="new-header-time-eassy-btn">
                    <Button class="new-header-time-eassy-btn-click" type="primary" @click="start">继续训练</Button>
                </div>
            </Modal>
        </div>

        <!--头部标题-->
        <!-- <div class="new-header-title">{{treatmentTitle}}</div> -->
        <div class="new-header-title">
            <div v-if="nineStrokesType == 'exam'" class="new-header-title-content" @click="headerModel('score')"><img
                    :src="rule" alt="">得分规则
            </div>
            <!-- <div style="margin: 0 auto;">{{btnBoolean ? "模拟考试" : order.title.name}}</div> -->
            <div class="new_header_middle">
                <div v-for="(item, index) in stepNname" :key="index" @click="changeStep(index)" :class="routeindex == index ? 'new_header_middle_single single_select' : index < stepindex ? 'new_header_middle_single single_is_select' : routeindex > index ? 'new_header_middle_single single_is_select' : 'new_header_middle_single'">
                    <div class="new_header_middle_single_white">
                        <span></span>
                    </div>
                    <p>{{item}}</p>
                    <div class="new_header_middle_single_blue">
                        <span></span>
                    </div>
                    <div class="new_header_middle_single_whit">
                        <span></span>
                    </div>
                    <div class="new_header_middle_single_bround">
                        <span></span>
                    </div>
                </div>
            </div>
            <div v-if="nineStrokesType == 'exam'" class="new-header-title-content" @click="headerModel('demo')"><img
                    :src="his" alt="">患者症状
            </div>
        </div>
        <modal-message :model="isModel" :title="modelTitle" :showNumber="showNumber"/>

        <!--头部下一步按钮-->
        <Button ref="handLeNextBtnRefs" type="primary" class="new-header-btn-next" @click="handLeNextBtnCli2"
                v-text="handLeNextBtnText"></Button>

        <!--统一输入框modal-->
        <Modal v-model="modalMine" :styles="{'top':'0.8rem','width':'14.04rem'}" :mask-closable='false' footer-hide
               @on-cancel="closeMine">
            <Tabs type="card" v-model="modalName">
                <TabPane label="我的小结" name="name1">
                    <Input v-model="inputText.content" type="textarea" placeholder="请输入解读内容..."/>
                </TabPane>
                <TabPane label="我的诊断" name="name2">
                    <div v-if="checkboxList.length">
                        <div class="tab-pane-list" v-for="(item, index) in checkboxList" :key="index">
                            <Collapse simple @on-change="handleCollapse(item)">
                                <Panel name="1" :hide-arrow="true">
                                    <div class="panel-img"
                                         :style="{backgroundColor: item.type == 1 ? '#A876F9' : item.type == 2 ? '#FFA003' : '#0AC7E6'}"></div>
                                    <div class="panel-content">{{item.type == 1 ? '主要诊断' : item.type == 2 ? '次要诊断' :
                                        '鉴别诊断'}}-{{item.case_diagnosis_name}}
                                    </div>
                                    <div class="panel-btn">{{item.isShow ? '收起' : '展开'}}</div>
                                    <div slot="content">
                                        <div class="panel-content-list" v-for="(item1, index1) in item.basis"
                                             :key="index1">
                                            <img class="panel-content-list-img"
                                                 :src="item1.state == 0 ? icon3 : item1.state == 2 ? icon1 : icon2"
                                                 alt="">
                                            <div v-if="item1.type==1" class="display-flex"
                                                 @click="handleModalRecord(item1.content)">
                                                <div style="width: 1rem;">问诊：</div>
                                                <div class="question">{{item1.content.question}}</div>
                                            </div>
                                            <div v-else-if="item1.type==2" class="display-flex">
                                                <div>体格检查：</div>
                                                <div>{{item1.content.name}}</div>
                                                <div style="display: flex; align-items: center"
                                                     v-if="item1.content.detail&&item1.content.detail.length>0">
                                                    <img v-if="detail1(item1).result_media_url" class="media"
                                                         :src="decideType(item1.content.result_media_type)" alt=""
                                                         @click="item1.content.result_media_type == 'Audio' ? baseAutodio(item1.type,detail1(item1).result_media_url,item1, detail1(item1)) :handleAssist(item1.content,item1.content.name)">
                                                </div>
                                            </div>
                                            <div v-else-if="item1.type==3" class="display-flex">
                                                <div>辅助检查：</div>
                                                <div>{{item1.content.name}}</div>
                                                <div style="display: flex; align-items: center">
                                                    <img v-if="item1.content.type == 'ExaminationReport'&&item1.content.detail.length>0"
                                                         class="detail-char-imgs" @click="handleModalImg(item1.content)"
                                                         :src="tableImg"/>
                                                    <img v-if="item1.content.type == 'ImageData'&&item1.content.detail.length>0"
                                                         class="detail-char-imgs" @click="handleModalImg(item1.content)"
                                                         :src="wordImg"/>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Panel>
                            </Collapse>
                        </div>
                    </div>
                    <div v-else class="my-decide">
                        <img :src="iconNone" alt="" style="height: 3.2rem;">
                        <div style="margin-top: 0.28rem;font-size: 0.32rem; color: #9397AD">未添加拟诊</div>
                    </div>
                </TabPane>
            </Tabs>
            <div class="model-main-title3">请选择您对该诊断的确信程度</div>
            <RadioGroup v-model="inputText.radio" style="margin-left: 0.8rem;">
                <div class="head-checkmark" v-for="(item, index) in believe" :key="item"
                     @click.passive="checkmarks(index)">
                    <Radio :label="item"></Radio>
                    <Icon :size="24" color="#5399f7" :class="index===1 ? 'checkmark-show' : 'checkmark-hide'"
                          class="check-mark-icon" type="md-checkmark"/>
                </div>
            </RadioGroup>
            <div class="model-footer-box3">
                <Button class="model-footer-btn3" type="primary" @click="handleSubmit">确定</Button>
            </div>
        </Modal>

        <!--处置治疗弹窗-->
        <Modal v-model="modal4" width="400" :styles="{'top':'27.3%'}" :mask-closable='false' footer-hide>
            <div slot="header" class="model-header">
                <span>病人处置方式</span>
            </div>
            <div class="model-main-title4">
                <Button class="model-footer-modal4" @click="handleResult(1)">作为门诊患者治疗</Button>
                <br>
                <!-- @click="handleResult(2)" -->
                <Button class="model-footer-modal4" @click="handleResult(2)">收患者入院治疗</Button>
            </div>
        </Modal>

        <!--下一步弹窗-->
        <Modal class="model-main-next4" v-model="modalList" width="800" :styles="{'top':'27.3%'}" footer-hide
               :mask-closable='false'>
            <div slot="header" class="model-header">
                <span>下一步</span>
            </div>
            <div class="model-main4">
                <Button
                        class="model-main-btn"
                        v-for='(item, index) in btnList'
                        :key="index"
                        :type="index == order.num+1 ? 'primary':'text'"
                        :style="index < order.num+1 ?'color: #4098FF;border:0.02rem solid #4098ff':'border:0.02rem solid #CDCED3'"
                        @click="inspect(item)">
                    {{item.title}}
                </Button>
            </div>
        </Modal>

        <!-- 结束考试 -->
        <IsEnd :show="showModal" :title="endTitle" @close="closeModal" :node_time="node_time" :accumulated_time="accumulated_time"/>

        <modal-record :record-modal-show='recordModalShow' :record-val="recordVal" @childrenRecord='childrenRecord'/>

        <modal-icon :picture="picture" :icon-modal-show="iconModalShow" :icon-val="modalIconVal"
                    @close-modal="closeModalIcon"/>
    </div>
</template>
<script>
    import types from '@/types'
    import clock from '_static/Icon/05-2.png'
    import {postData} from '@/api/postData'
    import {getData} from '@/api/data'
    import his from '_static/Icon/his.png'
    import rule from '_static/Icon/rule.png'
    import modalMessage from '../ModalMessage/index'
    import modalIcon from '@/view/single-page/Interrogation/QuasiDiagnosis/FindRecord/IconModal/index.vue'
    import modalRecord from './ModalRecord/index.vue'
    import icon1 from '_static/Icon/16-2.png'
    import icon2 from '_static/Icon/16-3.png'
    import icon3 from '_static/Icon/16-4.png'
    import icons from '_static/Icon/15-img.png'
    import iconAudio from '_static/Icon/15-audio.png'
    import iconVideo from '_static/Icon/video-play.png'
    import iconNone from '_static/Icon/14-1.png'
    import IsEnd from '_c/is-end/index'
    import {mapActions} from 'vuex'
    import $allAudio from '@/NewVue'
    import wordImg from '@/assets/images/word.png'
    import tableImg from '@/assets/images/table.png'

    export default {
        name: 'newHeader',
        props: {
            btnBoolean: {...types.PropsBoolean()}
        },
        components: {modalMessage, modalIcon, modalRecord, IsEnd},
        data() {
            return {
                tableImg, wordImg,
                his, rule, icon1, icon2, icon3, icons, iconAudio, iconVideo, iconNone,
                showModal: false,
                modal1: false,
                modal2: false,
                modal3: false,
                modal4: false,
                modalList: false,
                modalTime: false,
                // nineStrokesType: '',
                modalMine: false,
                modalName: 'name1',
                isMockExams: false,
                // btnList: [
                //   {title: '问诊', route: `/${NineStrokesType}/${this.$route.params.case_id}/interrogation`},
                //   {title: '体格检查', route: `/${NineStrokesType}/${this.$route.params.case_id}/bodyInspect`},
                //   {title: '辅助检查', route: `/${NineStrokesType}/${this.$route.params.case_id}/assistInspect`},
                //   {title: '诊断分析', route: `/${NineStrokesType}/${this.$route.params.case_id}/resultInspect`},
                // ],
                level: '',
                clock,
                terval: '',
                h: '00',
                m: '00',
                s: '00',
                order: {},
                model: {content: {label: "", content: "", radio: ""},},
                believe: ['非常确信', '确信', '有些确信', '不确信'],
                treatmentTitle: '',
                expert: '心脏病是一类比较常见的循环系统疾病。循环系统由心脏、血管和调节血液循环的神经体液组织构成，循环系统疾病也称为心血管病，包括上述所有组织器官的疾病，在内。病症:心脏病 就诊医院: 哈佛大学医学院教学附属波士顿儿童医院 就诊疗效:出生后通过心脏直视手术移除了肺动脉。天性心脏病:是指出生后因各种病因作用而导致的心脏异常,如冠状动脉粥样硬化性心脏病(冠心病)、风湿性心脏病、肥厚型心肌病、扩张型心肌病、高血压性心脏病。心脏病是一类比较常见的循环系统疾病。循环系统由心脏、血管和调节血液循环的神经体液组织构成，循环系统疾病也称为心血管病，包括上述所有组织器官的疾病，在内。病症:心脏病 就诊医院: 哈佛大学医学院教学附属波士顿儿童医院 就诊疗效:出生后通过心脏直视手术移除了肺动脉。天性心脏病:是指出生后因各种病因作用而导致的心脏异常,如冠状动脉粥样硬化性心脏病(冠心病)、风湿性心脏病、肥厚型心肌病、扩张型心肌病、高血压性心脏病。',
                isModel: false,
                modelTitle: '',
                showNumber: '',
                inputText: {content: '', radio: '确信'},
                checkboxList: [],
                recordVal: {},
                recordModalShow: false,
                picture: false,
                iconModalShow: false,
                modalIconVal: {},
                modalIconType: '',
                node_time: null,
                accumulated_time: null,
                start_time: true,
                timeout: null,
                stepNname:['问诊','体格检查','辅助检查','诊断','治疗'],
                routeindex:0,
                stepindex:0,
                typeDate:{}
            }
        },
        created() {
            // this.initialTime()
            this.opinion()
        },
        watch: {
            // 监听路由修改页面标题
            $route(_new) {
                let d = _new.path.split('/')
                if (d[3] == 'resultTreat') this.treatmentTitle = '处置治疗'
                else this.treatmentTitle = ''
                this.opinion()
                if (localStorage.getItem('NineStrokesType')) {
                    let types = +localStorage.getItem('NineStrokesType');
                    let NineStrokesType = types === 1 ? 'exam' : types === 2 ? 'task' : 'exercise';
                    // this.nineStrokesType = NineStrokesType
                    this.btnList.map((it) => {
                        let d = it.route.split('/');
                        d[1] = NineStrokesType;
                        it.route = d.join('/');
                    })
                }
            }
        },
        computed: {
            backText() {
                let arr = ['interrogation', 'bodyInspect', 'assistInspect', 'resultInspect', 'resultTreat']
                let d = this.$route.path.split('/')[3]
                return arr.includes(d) ? '退出' : '返回'
            },
            handLeNextBtnText() {
                let arr = ['exam-resultTreat', 'resultTreat', 'task-resultTreat']
                let exam = ['mock-exam', 'mockExam', 'task-mockExam']
                if (!this.btnBoolean) {
                    if (arr.includes(this.$route.name) && !this.isMockExams) return '完成'
                    else return '下一步'
                } else if (exam.includes(this.$route.name)) return '完成'
                else return arr.includes(this.$route.name) && this.isMockExams ? '下一步' : '完成'
            },
            endTitle() {
                return this.$route.name == 'exam-resultTreat' ? '考试' : this.$route.name == 'resultTreat' ? '练习' : '作业'
            },
            TYPES() {
                return +localStorage.getItem('NineStrokesType')
            },
            nineStrokesType() {
                return this.TYPES === 1 ? 'exam' : this.TYPES === 2 ? 'task' : 'exercise';
            },
            NineStrokesType() {
                return this.TYPES === 1 ? 'exam' : this.TYPES === 2 ? 'task' : 'exercise';
            },
            btnList() {
                return [
                    {title: '问诊', route: `/${this.NineStrokesType}/${this.$route.params.case_id}/interrogation`},
                    {title: '体格检查', route: `/${this.NineStrokesType}/${this.$route.params.case_id}/bodyInspect`},
                    {title: '辅助检查', route: `/${this.NineStrokesType}/${this.$route.params.case_id}/assistInspect`},
                    {title: '诊断分析', route: `/${this.NineStrokesType}/${this.$route.params.case_id}/resultInspect`},
                ]
            }
        },
        mounted() {
            this.setRouteIndex()
            this.setUserTime()
            let d = this.$route.path.split('/')
            if (d[3] == 'resultTreat') this.treatmentTitle = '处置治疗'
            else this.treatmentTitle = ''
            let arr = ['exam-resultTreat', 'resultTreat', 'task-resultTreat']
            if (arr.includes(this.$route.name)) this.isMockExam()
            postData("/v1/exercise/getNode",{type:parseInt(localStorage.getItem('DOTYPE'))}).then(res => { 
                this.stepindex = res.data.node_state
                this.typeDate = res.data
            })
        },
        methods: {
            ...mapActions(['SET_AUDIO_DATA']),
            closeModal() {
                this.showModal = false;
            },
            setRouteIndex(){
                switch (this.$route.name) {
                    case 'bodyInspect':
                        this.routeindex = 1
                    break;
                    case 'assistInspect':
                        this.routeindex = 2
                    break;
                    case 'resultInspect':
                        this.routeindex = 3
                    break;
                    case 'resultTreat':
                        this.routeindex = 4
                    break;
                }
                // console.log(this.routeindex);
            },
            changeStep(index){
                let state = parseInt(index)
                let pushname = "interrogation"
                switch (state) {
                    case 1:
                        pushname = "bodyInspect"
                    break;
                    case 2:
                        pushname = "assistInspect"
                    break;
                    case 3:
                        pushname = "resultInspect"
                    break;
                    case 4:
                        pushname = "resultTreat"
                    break;
                }
                if (index < this.stepindex) {
                    this.$router.push({
                        name:pushname
                    })
                }else{
                    if (index < this.routeindex) {
                        this.$router.push({
                            name:pushname
                        })
                    }
                }
            },
            goBack() {
                if (this.$route.path.split('/')[1] == 'exam') this.$router.push({
                    path: '/exam-case',
                    query: {id: parseInt(JSON.parse(localStorage.getItem('CASEITEM')).id)}
                })
                else if (this.$route.path.split('/')[1] == 'task') {
                    this.pause()
                    this.$router.push({
                        path: '/task-case',
                        query: {id: parseInt(JSON.parse(localStorage.getItem('CASEITEM')).id)}
                    })
                }else this.$router.push({path: '/home'})
            },
            checkmarks(i) {
                this.$nextTick(() => {
                    this.$config.setCheckmarkIcon(i, '.head-checkmark', 'radio')
                })
            },
            handLeNextBtnCli() {
                let arr = ['exam-resultTreat', 'resultTreat', 'task-resultTreat']
                let exam = ['mock-exam', 'mockExam', 'task-mockExam']
                if (!this.btnBoolean) {
                    // this.handleModal()
                    if (arr.includes(this.$route.name) && this.isMockExams) this.handleModal()
                    else this.handleModal()
                } else if (exam.includes(this.$route.name)) {
                    this.handleRes()
                } else if (arr.includes(this.$route.name)) {
                    if (this.isMockExams) this.handleModal()
                    else this.handleRes()
                }
            },
            handLeNextBtnCli2() {
                let rourteindex = 0
                switch (this.$route.name) {
                    case "interrogation":
                        rourteindex = 1
                    break;
                    case "bodyInspect":
                        rourteindex = 2
                    break;
                    case "assistInspect":
                        rourteindex = 3
                    break;
                    case "resultInspect":
                        rourteindex = 4
                    break;
                    case "resultTreat":
                        rourteindex = 5
                    break;
                }
                postData("/v1/exercise/getNode",{type:parseInt(localStorage.getItem('DOTYPE'))}).then(res => {
                    if (res.res_code == 1) {
                        this.stepindex = res.data.node_state
                        let pushname = "interrogation"
                        console.log(rourteindex,res.data.node_state);
                        if (rourteindex == res.data.node_state) {
                            switch (res.data.node_state) {
                                case 1:
                                pushname = "bodyInspect"
                                break;
                                case 2:
                                pushname = "assistInspect"
                                break;
                                case 3:
                                pushname = "resultInspect"
                                break;
                                case 4:
                                pushname = "resultTreat"
                                break;
                            }
                            if (res.data.node_state == 4) {
                                postData("/v1/exercise/getQuasiDiagnoseList").then(res1 => {
                                    if (res1.data.length) {
                                        postData("/v1/exercise/getPatientHandle").then(res2 => {
                                            if (res2.data.id) {
                                                postData("/v1/exercise/setNode",{node_state:res.data.node_state + 1,node_time:this.typeDate.node_time,accumulated_time:this.typeDate.accumulated_time,type:parseInt(localStorage.getItem('DOTYPE'))}).then(res3 => {
                                                    if (res3.res_code == 1) {
                                                        this.$router.push({
                                                            name:"resultTreat"
                                                        })
                                                    } else {
                                                        console.log(res3); 
                                                    }
                                                })
                                            }else{
                                                this.modal4 = true
                                            }
                                        })
                                    }else{
                                        this.$Message.warning('请添加诊断');
                                    }
                                })
                            }else if(res.data.node_state == 5){
                                this.showModal = true
                            }else{
                                postData("/v1/exercise/setNode",{node_state:res.data.node_state + 1,node_time:this.typeDate.node_time,accumulated_time:this.typeDate.accumulated_time,type:parseInt(localStorage.getItem('DOTYPE'))}).then(res2 => {
                                    if (res2.res_code == 1) {
                                        //判断完成
                                        if(this.handLeNextBtnText == '完成'){
                                            this.showModal = true
                                        }else{
                                            this.$router.push({
                                                name:pushname
                                            })
                                        }
                                        
                                    } else {
                                        console.log(res2); 
                                    }
                                })
                            }
                        }else{
                            switch (rourteindex) {
                                case 1:
                                pushname = "bodyInspect"
                                break;
                                case 2:
                                pushname = "assistInspect"
                                break;
                                case 3:
                                pushname = "resultInspect"
                                break;
                                case 4:
                                pushname = "resultTreat"
                                break;
                            }
                            if(this.handLeNextBtnText == '完成'){
                                this.showModal = true
                            }else{
                                this.$router.push({
                                    name:pushname
                                })
                            }
                            
                        }
                        
                    }else{
                        console.log(res);
                    }
                })
            },
            isMockExam() {
                // getData('train/getObjectivetest').then(res => {
                //     if (res) this.isMockExams = res.data.length > 0
                // })
            },
            detail1(item1) {
                return item1.content.detail[0]
            },
            handleTitle(t, i) {
                return this.$config.handleTitle(t, i)
            },
            handleModalImg(t) {
                this.modalIconVal = t
                this.iconModalShow = true
            },
            // 检测并且记录操作进度
            CheckMark(d, it) {
                console.log(d,it);
                // postData('/v1/exercise/setNode', {node_state:5,node_time:this.typeDate.node_time,accumulated_time:this.typeDate.accumulated_time,type:parseInt(localStorage.getItem('DOTYPE'))}).then((res) => {
                //     if (res.res_code && it) {
                //         this.$router.replace(it.route)
                //         this.modalList = false
                //     }
                // })
            },
            // 下一步弹窗流程判断
            inspect(item) {
                let list = {'问诊': 1, '体格检查': 2, '辅助检查': 3, '诊断分析': 4}
                if (this.$route.path !== item.route) this.CheckMark(list[item.title], item)
                else this.$Message.warning('非法操作');
            },
            //  查询当前症状练习操作进度
            isNext() {
                let id = JSON.parse(localStorage.getItem('InterrogationName')).id
                let p = postData('/v1/exercise/getNode', {type:parseInt(localStorage.getItem('DOTYPE'))}).then((res) => {
                    if (res.data && res.data.node_state) return res.data.node_state
                })
                return p
            },
            //处理音频
            handleMusic(data) {
                let arr = []
                data.forEach(it => {
                    if (it.basis) arr = [...arr, ...it.basis]
                });
                if (arr.length) {
                    let d = this.$config.setAudioList(arr, 3)
                    let da = [...d, ...this.$store.state.AUDIO_LIST]
                    // console.log(da);
                    this.SET_AUDIO_DATA(da)
                }
            },
            //  判断下一步按钮展示哪个解读的弹窗
            isHandleModal(val) {
                // console.log(this.$route.path,'this.$route.path')
                if (this.$config.routePath(this.$route) == 'resultTreat') {
                    let d = this.$route.path.split('/')
                    if ((d[1] === 'exercise') || (d[1] === 'task') || d[1] === 'exam') {
                        if (this.isMockExams) {
                            this.$router.replace({path: '/' + d[1] + '/' + d[2] + '/mock-exam'})
                            this.CheckMark(6)
                        } else this.showModal = true
                    }
                } else {
                    // getData('train/getQuasiDiagnosis').then(res => {
                    //     let modalInit = () => {
                    //         res.data.map((item, index) => {
                    //             item.isShow = false
                    //             item.basis = JSON.parse(item.basis)
                    //         })
                    //         this.checkboxList = res.data
                    //         if (res.data.length) this.handleMusic(res.data)
                    //         this.modalName = 'name1'
                    //         if(val) this.modal4 = true
                    //         else this.modalMine = true
                    //     }
                    //     if (this.$config.routePath(this.$route) == 'resultInspect') {
                    //         if (!res.data || res.data.length == 0) {
                    //             this.$Message.warning('添加拟诊');
                    //         } else if (res.data && res.data.length > 0) {
                    //             if (res.data[0].basis) modalInit()
                    //             else this.$Message.warning('添加依据');
                    //         }
                    //     } else modalInit()
                    // })
                }
            },
            // 判断 下一步按钮展示 解读的弹窗/下一步弹窗
            handleModal() {
                this.isNext().then((state) => {
                    let force_unscramble_content = JSON.parse(localStorage.getItem('InterrogationName')).force_unscramble ? JSON.parse(JSON.parse(localStorage.getItem('InterrogationName')).force_unscramble_content) : null
                    if (Number.isInteger(state) && (force_unscramble_content && force_unscramble_content.includes(String(state)) || this.isMockExams)) this.isHandleModal()
                    else {
                        if (state == 5 || state == 4) this.isHandleModal(true)
                        else if(state < 4) this.modalList = true
                        else if (4 < state < 5) this.modal4 = true
                        // else if (state === 4) this.modal4 = true
                    }
                })
            },
            confirms() {
                this.modalList = true
                this.postModal()
            },

            // 新增解读操作请求
            postStudentDecode(d) {
                postData('train/addStudentDecode', d).then((res) => {
                    if (res) {
                        // this.clearContent()
                        this.$Message.success('解答成功');
                        let list = {'问诊解答': 1.5, '体格检查解答': 2.5, '辅助检查解答': 3.5, '诊断分析解答': 4.5}
                        this.CheckMark(list[d.type])
                    }
                })
            },
            // 添加解读数据参数并进行新增解读请求
            postModal() {
                let data = null
                switch (this.order.num) {
                    case 0:
                        data = {type: "问诊解答"}
                        break
                    case 1:
                        data = {type: "体格检查解答"}
                        break
                    case 2:
                        data = {type: "辅助检查解答"}
                        break
                    default:
                        data = {type: "诊断分析解答"}
                        break
                }
                this.postStudentDecode({...data, decode: this.model.content})
            },
            // 选择病人处置方式弹窗
            handleResult(n) {
                let d = this.$route.path.split('/')
                d[3] = 'resultTreat'
                let d1 = n == 1 ? 'AmbulatoryTreatment' : 'HospitalizedTreatment'
                postData('/v1/exercise/addPatientHandle', {patient_handle: n}).then((res) => {
                    if (res.res_code == 1){
                        // console.log(res,"chooseHandleWay");
                        localStorage.setItem('PATIENTID',res.data.id)
                        this.$router.replace({path: d.join('/'), query: {method: 1}})
                    }
                })
                if (n == 1) {
                    this.treatmentTitle = '处置治疗'
                    this.CheckMark(5)
                }
                this.modal1 = false
                this.modal2 = false
                this.modal4 = false
            },
            // 点击完成按钮事件
            handleRes() {
                this.$emit('complete')
            },
            // 计时器计时事件
            setTime(n, m) {
                let t = Number.parseInt(+n) + 1
                return t < 10 ? '0' + t : t
            },
            setUserTime() {
                postData('/v1/exercise/getNode',{type:parseInt(localStorage.getItem('DOTYPE'))}).then(res => {
                    if (res.res_code == 1) {
                        let difference
                        if (res.data.node_state == 0) {
                            difference = res.data.accumulated_time
                            this.modalTime = true
                        }else {
                            difference = new Date().getTime() - parseInt(res.data.node_time) + res.data.accumulated_time
                            setTimeout(() => {
                                this.getTime()
                                this.terval = setInterval(this.getTime, 1000)
                            }, 1000 - res.data.accumulated_time%1000)
                            // this.terval = setInterval(this.getTime, 1000)
                        }
                        this.node_time = res.data.node_time
                        this.accumulated_time = res.data.accumulated_time
                        localStorage.setItem("CASEDIAID",res.data.id)
                        if (difference) {
                            let ns = parseInt((difference / 1000) % 60)
                            let nm = parseInt((difference / 60000) % 60)
                            let nh = parseInt((difference / 3600000) % 24)
                            let setT = (x) => {
                                return x < 10 ? '0' + x : x
                            }
                            this.s = setT(ns);
                            this.m = setT(nm);
                            this.h = setT(nh);
                        }
                    }
                })
            },
            getTime() {
                // this.setUserTime()
                let str = '00'
                this.s = this.setTime(this.s);
                if (this.s == 60) {
                    this.s = str
                    this.m = this.setTime(this.m)
                    if (this.m == 60) {
                        this.m = str
                        this.h = this.setTime(this.h)
                        if (this.h == 25) this.h = this.m = this.s = str
                    }
                }
            },
            // 计时器暂停
            pause() {
                let newDate = new Date().getTime()
                let data = {
                    node_time: String(new Date().getTime()),
                    node_state: 0,
                    accumulated_time: this.accumulated_time + new Date().getTime() - this.node_time
                }
                postData('train/setNode', data).then(res => {
                    if (res.res_code == 1) {
                        clearInterval(this.terval)
                        this.modalTime = true
                    }
                })
            },
            // 计时器继续
            start() {
                if(this.start_time) {
                    this.start_time = false
                    postData('/v1/exercise/getNode',{type:parseInt(localStorage.getItem('DOTYPE'))}).then(res => {
                        if(res.res_code == 1) {
                            this.accumulated_time = res.data.accumulated_time
                            this.node_time =  String(new Date().getTime())
                            let data = {
                                node_time: this.node_time,
                                node_state: 1,
                                accumulated_time: res.data.accumulated_time
                            }
                            postData('train/setNode', data).then(res => {
                                if (res.res_code == 1) {
                                    setTimeout(() => {
                                        this.getTime()
                                        this.terval = setInterval(this.getTime, 1000)
                                    }, 1000 - data.accumulated_time%1000)
                                    // this.terval = setInterval(this.getTime, 1000)
                                    this.modalTime = false
                                    setTimeout(() => {this.start_time = true}, 500)
                                }
                            })
                        }
                    })
                }
            },
            // 计时器初始化计时
            // initialTime() {
            //     this.terval = setInterval(this.getTime, 1000)
            // },
            // 对弹窗标题进行赋值
            setTitle(num, nums, title) {
                this.order.num = num
                this.order.nums = nums
                this.order.title = {name: title[0], first: title[1], second: title[2], third: title[3]}
            },
            // 根据路由判断弹窗展示内容
            opinion() {
                switch (this.$config.routePath(this.$route)) {
                    case 'interrogation':
                        this.setTitle(0, 2, ['问诊', '拟诊', '诊断依据', ''])
                        break
                    case 'bodyInspect':
                        this.setTitle(1, 1, ['体格检查', '体格检查', '', ''])
                        break
                    case 'assistInspect':
                        this.setTitle(2, 1, ['辅助检查', '辅助检查', '', ''])
                        break
                    case 'resultInspect':
                        this.setTitle(3, 3, ['诊断分析', '主要诊断', '诊断依据', '请选择你对该诊断的确信程度'])
                        break
                    default:
                        this.setTitle(3, 4, ['诊断分析', '主要诊断', '诊断依据', '请选择你对该诊断的确信程度'])
                        break
                }
            },
            headerModel(val) {
                this.isModel = !this.isModel
                this.modelTitle = val == 'score' ? '得分规则' : '患者信息'
                this.showNumber = val == 'score' ? '1' : '2'
            },
            checkContent(content) {
                let check = {
                    interrogation: 1,
                    bodyInspect: 2,
                    assistInspect: 3
                }
                let num = String(check[this.$config.routePath(this.$route)])
                return JSON.parse(localStorage.getItem('InterrogationName')).force_unscramble_content ? JSON.parse(localStorage.getItem('InterrogationName')).force_unscramble_content.includes(num) ? content : true : true
            },
            handleSubmit() {
                if (this.checkContent(this.inputText.content)) {
                    var obj = {type: '', decode: this.inputText}
                    switch (this.$config.routePath(this.$route)) {
                        case 'interrogation':
                            obj.type = '问诊解答'
                            break
                        case 'bodyInspect':
                            obj.type = '体格检查解答'
                            break
                        case 'assistInspect':
                            obj.type = '辅助检查解答'
                            break
                        case 'resultInspect':
                            obj.type = '诊断分析解答'
                            break
                    }
                    postData('train/addStudentDecode', obj).then(res => {
                        if (res.res_code == 1) {
                            this.modalMine = false
                            if (this.$config.routePath(this.$route) == 'resultInspect') this.modal4 = true
                            else this.modalList = true
                            // this.$Message.success('解答成功');
                            let list = {'问诊解答': 1.5, '体格检查解答': 2.5, '辅助检查解答': 3.5, '诊断分析解答': 4.5}
                            this.CheckMark(list[obj.type])
                            this.inputText.content = ''
                            this.inputText.radio = '确信'
                        }
                    })
                } else {
                    this.$Message.info('请进行解读')
                }
            },
            handleCollapse(item) {
                item.isShow = !item.isShow
            },
            handleModalRecord(t) {
                this.recordVal = t
                this.recordModalShow = true
            },
            childrenRecord(childrenRecord) {
                this.recordModalShow = childrenRecord
            },
            handleAssist(val, name) {
                this.modalIconType = val.result_media_type
                this.picture = true
                this.iconModalShow = true
                this.modalIconVal = val.result_media_type == 'Picture' ? val : val.detail[0]
                this.modalIconVal.name = name
            },
            closeModalIcon() {
                this.iconModalShow = false
            },
            baseAutodio(type, url, it, t) {
                let id = it.id + '' + t.id
                let currentAudioPlay = {type: type + '我的诊断', url, id: +(id)}
                $allAudio.$emit('all-audio-play', currentAudioPlay)
                // this.$emit('audio-play', true)
            },
            closeMine() {
                this.modalMine = false
                $allAudio.$emit('all-audio-play', {})
            },
            decideType(val) {
                switch (val) {
                    case 'Audio':
                        return this.iconAudio
                        break
                    case 'Video':
                        return this.iconVideo
                        break
                    case 'Picture':
                        return this.icons
                        break
                }
            }
        }
    }
</script>
<style scoped lang="less">
    @import "./index.css";

    .back {
        width: 60px;
        height: 30px;
        position: absolute;
        text-align: center;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #FFFFFF;
        cursor: pointer;
        left: 0;
        background: #4098FF;
        border-radius: 0 1.64rem 1.64rem 0;
        line-height: 30px;
        color: #fff;
    }

    /deep/ .ivu-modal-header {
        border: none;
        padding: 0.4rem 0.32rem;
    }

    /deep/ .ivu-modal-footer {
        border: none;
        padding: 0.6rem 5rem 1.12rem 5rem;
    }

    /deep/ .ivu-tabs-nav {
        font-size: 0.4rem;
        line-height: 0.56rem;
    }

    /deep/ .ivu-tabs-tabpane {
        background: #FFFFFF;
        border: 0.02rem solid #C8CCDD;
        border-radius: 0 0.08rem 0.08rem 0.08rem;
        height: 8.08rem;
        width: 12.44rem;
        padding: 0.3rem 0.4rem;
        overflow: hidden;
        margin: 0 0.8rem;
        overflow-y: auto;
    }

    /deep/ .ivu-tabs.ivu-tabs-card > .ivu-tabs-bar .ivu-tabs-tab {
        background: #FFFFFF;
        box-shadow: 0 0 0.08rem 0 rgba(64, 152, 255, 0.20);
        border-radius: 0.35rem 0.35rem 0 0;
        font-family: PingFangSC-Regular;
        font-size: 0.36rem;
        color: rgba(71, 76, 99, 0.70);
        letter-spacing: 0;
        text-align: center;
        line-height: 0.44rem;
        width: 2.28rem;
        height: 0.7rem;
    }

    /deep/ .ivu-tabs.ivu-tabs-card > .ivu-tabs-bar .ivu-tabs-tab-active {
        /*transform: rotate(-270deg);*/
        background: #4098FF;
        box-shadow: 0 0 0.08rem 0 rgba(64, 152, 255, 0.20);
        border-radius: 0.35rem 0.35rem 0 0;
        /*transform: rotate(540deg);*/
        font-family: PingFangSC-Regular;
        font-size: 0.36rem;
        color: #FFFFFF;
        letter-spacing: 0;
        text-align: center;
        line-height: 0.44rem;
    }

    /deep/ .ivu-tabs.ivu-tabs-card > .ivu-tabs-bar .ivu-tabs-nav-container {
        height: 0.7rem;
    }

    /deep/ .ivu-btn-text {
        font-size: 0.36rem;
        color: #474C63;
    }

    /deep/ .ivu-btn {
        font-size: 0.36rem;
    }

    /deep/ .ivu-modal-body {
        padding: 0;
    }

    /deep/ .model-footer-btn {
        width: 4rem;
        height: 0.72rem;
        font-size: 0.32rem;
        line-height: 0.44rem;
    }

    /deep/ .ivu-tabs-bar {
        margin: 0.8rem 0.8rem 0 0.8rem;
        border: none;
    }

    /deep/ .ivu-tabs-tab {
        padding: 0.16rem 0.32rem 0.4rem 0.32rem;
    }

    /deep/ .ivu-radio-inner {
        width: 0.44rem;
        height: 0.44rem;
        border-radius: 0.08rem;
    }

    /deep/ .ivu-radio-wrapper {
        font-size: 0.32rem;
        margin-right: 0.6rem;
    }

    /deep/ .ivu-radio .ivu-radio-inner {
        background-position: 0.03rem 0.03rem;
    }

    /deep/ .ivu-radio-checked .ivu-radio-inner {
        border-color: #5298f7;
    }

    /deep/ .ivu-radio-inner::after {
        display: none;
    }

    /deep/ .ivu-tabs-ink-bar {
        display: none;
    }

    /deep/ textarea.ivu-input {
        width: 100%;
        height: 100%;
        resize: none;
        border: none;
        box-shadow: none;
        font-size: 0.32rem;
    }

    /deep/ .ivu-collapse-header {
        display: flex;
        align-items: center;
    }

    /deep/ .ivu-collapse {
        border: none;
        width: 100%;
    }

    /deep/ .ivu-input-wrapper {
        height: 100%;
    }
    .new_header_middle_single{
        position: relative;
        margin-right: 2px;
        // cursor: pointer;
    }
    .single_blue{
        background: #64ABFF;
    }
    .single_is_select{
        background: #F4F9FF;
        cursor: pointer;
        p{
            color: #4098FF;
        }
        .new_header_middle_single_blue{
            right:-41px;
        }
        .new_header_middle_single_bround{
            display: none;
        }
    }
    .single_select{
        background: #64ABFF;
        .new_header_middle_single_bround{
            display: none;
        }
        .new_header_middle_single_whit{
            display: none;
        }
    }
    .new_header_middle_single_blue{
        z-index: 2;
        width: 20px;
        border: 20px solid;
        border-color: transparent transparent transparent #64ABFF;
        position: absolute;
        right:-40px;
        top:0;
    }
    .new_header_middle_single_white{
        z-index: 1;
        width: 20px;
        border: 20px solid;
        border-color: transparent transparent transparent #ffffff;
        position: absolute;
    }
    .new_header_middle_single_bround{
        z-index: 2;
        width: 20px;
        border: 20px solid;
        border-color: transparent transparent transparent #AAB0CC;
        position: absolute;
        right:-40px;
        top:0;
    }
    .new_header_middle_single_whit{
        z-index: 2;
        width: 20px;
        border: 20px solid;
        border-color: transparent transparent transparent #F4F9FF;
        position: absolute;
        right:-40px;
        top:0;
    }
</style>
