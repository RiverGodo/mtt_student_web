<template>
 <!--  -->
    <div :style="styles" ref="bodyInspect" class="body-inspect" style="height: calc(100vh - 140px);over-flow:hidden">
        <!--珊格布局组件-->
        <thinking-row :type="types" :arrow="arrow">
            <!--体格检查内容-->
            <div slot="main" class="body-main">
                <!--体格检查底部框-->
                <div class="body-main-bottom">
                    <!--底部选择部位框-->
                    <div class="body-main-bottom-left" :style="bodyLeft">
                      
                        <!-- height: 8rem; -->
                        <!-- <div style="flex: 1; "> -->
                            <div class="body-main-bottom-left-newtitle">检查部位</div>
                            <Type-inquiry title="" typeUrl="train/getPhyExamRegion" :attributes='attributesAll'
                                          :contentList="secondBody" @type-problem="problemVal" @reset-body-params="resetBodyParams"
                                          :chanceModel="chanceModel"
                                          :unCheckList="unCheckList" :bodyInsDeleteID="bodyInsDeleteID"
                                          :collapse-body="collapseBody" :is-three-tree="true"
                                          style="height: 100%;overflow-y: auto"/>
                        <!-- </div> -->
                    </div>
                    <div v-if="!isReading" class="body-main-bottom-right" :style="bodyMain">
                        <!--结果检查结果框-->
                        <div class="body-bottom-right-top">
                            <div class="body-bottom-right-top-title">已选检查项</div>
                            <div class="checked-items-btn">
                                <Button class="checked-items-btn-check" @click="bodyChecked" type='primary'>检查</Button>
                            </div>
                        </div>
                        <div class="body-checks">
                            <!-- 未检查 -->
                            <div v-if="unCheckList&&unCheckList.length>0" class="checked-items-main">
                                <div v-for="(item,index) in unCheckList" :key="index"
                                     class="checked-items-content-item">
                                    <span>{{item.name}}</span>
                                    <div class="basis-moal-Checkbox-icon-right">
                                        <span class="checked-items-span uncheck-color">未检查</span>
                                        <img @click="deleteList(index,item)" class="checked-items-content-img"
                                             :src="deleteImg"/>
                                    </div>
                                </div>
                            </div>
                            <Divider class="dividers" v-if="unCheckList.length>0&&checkList.length>0"/>
                            <!--已检查-->
                            <div v-if="checkList&&checkList.length>0" class="checked-list-title">已检查项</div>
                            <div v-if="checkList&&checkList.length>0" class="checked-items-main">
                                <div v-for="(item,index) in checkList" :key="index" class="checked-items-content-item">
                                    <span>{{item.content.name}}</span>
                                    <div class="basis-moal-Checkbox-icon-right">
                                        <span class="checked-items-span check-color">已检查</span>
                                        <span @click="result(item)"
                                              class="checked-items-content-text see-color">查看结果</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-if="isReading" class="check-results-main">
                        <img @click="close" class="examination-result-close" :src="x"/>
                        <div class="body-bottom-right-main" :style="checkResultsHeight">
                            <div class="check-results-list">
                                <div class="body-main-title">检查部位： {{checkResultsList.name}}</div>
                                <div class="body-main-title">检查结果：{{checkResultsList.result[0].result_text}}</div>
                                <div v-if="checkResultsList.result&&checkResultsList.result.length>0">
                                    <div v-for="(item, index) in checkResultsList.result" :key="index">
                                        <div v-if="item.detail&&item.detail.length>0">
                                            <Collapse class="collapse-body" v-if="item.detail.length>1" accordion
                                                      simple>
                                                <Panel v-for="(it, i) in item.detail" :key="i">
                                                    <span class="collapse-title" v-text="handleTitle(it,i)"></span>
                                                    <img class="collapse-title-img" :src="handleImgs(it.result_media_type)"
                                                         alt=""/>
                                                    <div slot="content">
                                                        <img v-if="it.result_media_type == 'Picture'"
                                                             :src="url + it.result_media_url" alt=""
                                                             style="width:100%">
                                                        <video class="collapse-video"
                                                               v-else-if="it.result_media_type == 'Video'" autoplay controls
                                                               width="100%" height="100%"
                                                               :src="url + it.result_media_url"></video>
                                                        <audio class="collapse-audio"
                                                               v-else-if="it.result_media_type == 'Audio'"
                                                               :src="url + it.result_media_url" controls id="audio"
                                                               style="width: 100%;height: 4rem;"></audio>
                                                    </div>
                                                </Panel>
                                            </Collapse>
                                            <div v-if="item.detail.length">
                                                <div v-for="(item1, index1) in item.detail" :key="index1">
                                                    <img v-if="item1.result_media_type == 'Picture'"
                                                         :src="url + item1.result_media_url" alt=""
                                                         style="width:100%">
                                                    <video class="collapse-video"
                                                           v-else-if="item1.result_media_type == 'Video'" autoplay controls
                                                           width="100%" height="100%"
                                                           :src="url + item1.result_media_url"></video>
                                                    <audio class="collapse-audio"
                                                           v-else-if="item1.result_media_type == 'Audio'"
                                                           :src="url + item1.result_media_url" controls id="audio"
                                                           style="width: 100%;height: 4rem;"></audio>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
<!--                                <div v-if="checkResultsList.detail&&checkResultsList.detail.length>0">-->
<!--                                    <Collapse class="collapse-body" v-if="checkResultsList.detail.length>1" accordion-->
<!--                                              simple>-->
<!--                                        <Panel v-for="(it, i) in checkResultsList.detail" :key="i">-->
<!--                                            <span class="collapse-title" v-text="handleTitle(it,i)"></span>-->
<!--                                            <img class="collapse-title-img" :src="handleImgs(it.result_media_type)"-->
<!--                                                 alt=""/>-->
<!--                                            <div slot="content">-->
<!--                                                <img v-if="it.result_media_type == 'Picture'"-->
<!--                                                     :src="url + it.result_media_url" alt=""-->
<!--                                                     style="width:100%">-->
<!--                                                <video class="collapse-video"-->
<!--                                                       v-else-if="it.result_media_type == 'Video'" autoplay controls-->
<!--                                                       width="100%" height="100%"-->
<!--                                                       :src="url + it.result_media_url"></video>-->
<!--                                                <audio class="collapse-audio"-->
<!--                                                       v-else-if="it.result_media_type == 'Audio'"-->
<!--                                                       :src="url + it.result_media_url" controls id="audio"-->
<!--                                                       style="width: 100%;height: 4rem;"></audio>-->
<!--                                            </div>-->
<!--                                        </Panel>-->
<!--                                    </Collapse>-->
<!--                                    <div v-if="checkResultsList.detail.length==1">-->
<!--                                        <img v-if="checkResults0.result_media_type == 'Picture'"-->
<!--                                             :src="url + checkResults0.result_media_url" alt=""-->
<!--                                             style="width:100%">-->
<!--                                        <video class="collapse-video"-->
<!--                                               v-else-if="checkResults0.result_media_type == 'Video'" autoplay controls-->
<!--                                               width="100%" height="100%"-->
<!--                                               :src="url + checkResults0.result_media_url"></video>-->
<!--                                        <audio class="collapse-audio"-->
<!--                                               v-else-if="checkResults0.result_media_type == 'Audio'"-->
<!--                                               :src="url + checkResults0.result_media_url" controls id="audio"-->
<!--                                               style="width: 100%;height: 4rem;"></audio>-->
<!--                                    </div>-->
<!--                                </div>-->
                            </div>
                        </div>
                        <Card class="body-bottom-right-card" v-if="isShow">
                            <Unscramble :unscramble-show="unscrambleShow" @unsolved-modal="unsolvedModal"
                                        @close-modal="closeModal"
                                        :type-title="typeTitle" :regionId="tool_region_id"/>
                            <div class="body-bottom-right-card-text">诊断后需要输入您的解读</div>
                            <Button class="body-bottom-right-card-btn" type="primary" @click="reading">解读</Button>
                        </Card>
                    </div>
                </div>
            </div>
            <!--右侧侧边栏组件-->
            <quasi-diagnosis :type-diagnosis=tool slot="right" style="height: 100%"/>
        </thinking-row>
    </div>
</template>
<script>
    import {getData} from '@/api/data.js'
    import {postData} from '@/api/postData.js'
    import Unscramble from '_c/Unscramble'
    import thinkingRow from '_c/ThinkingRow'
    import TypeInquiry from '_c/TypeInquiry/index.vue'
    import quasiDiagnosis from '../Interrogation/QuasiDiagnosis/index'
    import blue from '_static/Icon/blue.png'
    import url from '_conf/media'
    import {mapState} from 'vuex'
    import audioImg from '_static/Icon/15-audio.png'
    import imgs from '_static/Icon/15-img.png'
    import videoImg from '_static/Icon/video-play.png'
    import deleteImg from '_static/Icon/delete13.png'
    import x from '_static/Icon/x.png'

    export default {
        name: "index",
        components: {thinkingRow, quasiDiagnosis, Unscramble, TypeInquiry},
        data() {
            return {
                styles: {}, deleteImg, x,
                audioImg, imgs, videoImg,
                types: 'mainRight',
                arrow: false,
                bodyImg: '',
                blue,
                screenWidth: 0,
                screenHeight: 0,
                tool: '',
                body: '',
                name: '',
                checkList: [],
                isReading: false,
                isNecessary: false,
                newToolList: [],
                newBodyList: [],
                bodyLeft: {},
                bodyMain: {},
                toolId: '',
                bodyId: '',
                partList: [],
                resultId: [],
                unscrambleShow: false,
                typeTitle: '体格检查解读',
                visible: false,
                style: 'color: #A2A4B0',
                isShow: false,
                showList: 1,
                checkResultsList: [],
                result_media_type: '',
                result_media_url: '',
                ctx: '',
                url,
                hintStyle: [],
                sex: '',
                attributesAll: {
                    title: "name",
                    query: "",
                    child: "name",
                    parents_id: "",
                    tool_id: "",
                    isNecessary: false,
                },
                bodyInsDeleteID: null,
                secondBody: [],
                tool_region_id: null,
                chanceModel: false,
                collapseBody: '',
                unCheckList: [],
                checkResultsHeight: {}
            }
        },
        computed: {
            ...mapState(['SECREEN_WIDTH', 'SECREEN_HEIGTH']),
            checkResults0() {
                return this.checkResultsList.detail[0]
            },
        },
        watch: {
            // // 监听body宽度自适应布局
            SECREEN_WIDTH(_new) {
                this.getAddBasis(_new)
                this.bodyLeft.height = `${this.SECREEN_HEIGTH - 80}px`
            },
            // // 监听body高度自适应布局
            SECREEN_HEIGTH(_new) {
                console.log(_new)
                this.bodyMain.height = _new - 80 + 'px'
                this.setCheckResultsHeight()
            }
        },
        beforeDestroy() {
            this.$refs.bodyInspect = null;
        },
        methods: {
            result(t) {
                
                this.checkResultsList = t.content
                if (this.checkResultsList.result && this.checkResultsList.result.length) {
                    this.checkResultsList.result.forEach((item, index) => {
                        if (item.detail && item.detail.length > 0) {
                            item.detail.map((t) => {
                                let t1 = ''
                                if (t.result_media_url && t.result_media_url != null) {
                                    let url = t.result_media_url.split('/')
                                    let tit = url[url.length - 1].split('.')
                                    let reg = new RegExp("[\\u4E00-\\u9FFF]+", "g");
                                    t1 = reg.test(tit[0]) ? tit[0] : url[url.length - 2]
                                }
                                t.title = t1
                            })
                        }
                        this.isReading = true
                        this.isNecessary = item.is_force_explain
                        this.attributesAll.isNecessary = item.is_force_explain
                        this.isShow = item.is_force_explain
                        this.result_media_type = item.result_media_type
                        this.tool_region_id = item.tool_region_id
                    })
                }
                if(this.checkResultsList.detail&&this.checkResultsList.detail.length>0){
                    this.checkResultsList.detail.map((t)=> {
                        let t1 = ''
                        if(t.result_media_url&&t.result_media_url!=null){
                            let url = t.result_media_url.split('/')
                            let tit = url[url.length-1].split('.')
                            let reg = new RegExp("[\\u4E00-\\u9FFF]+","g");
                            t1 = reg.test(tit[0]) ? tit[0] : url[url.length-2]
                        }
                        t.title = t1
                    })
                }
                // this.isReading = true
                // this.isNecessary = t.is_force_explain
                // this.attributesAll.isNecessary = t.is_force_explain
                // this.isShow = t.is_force_explain
                // this.result_media_type = t.result_media_type
                // this.tool_region_id = t.tool_region_id
            },
            close() {
                this.isReading = false
            },
            bodyChecked() {
                let d = [];
                if (this.unCheckList.length > 0) {
                    this.unCheckList.forEach((t) => {
                        d.push({tool_region_id: t.id, name: t.name})
                    })
                }
                if (d.length > 0) {
                    postData('train/getPhysicalExaminationResult', {physical_param: d}).then((res) => {
                        if (res.res_code == 1) {
                            this.$Message.success('检查成功');
                            this.getCheckList()
                            this.unCheckList = []
                        }
                    })
                } else this.$Message.warning('请选择检查项')
            },
            getCheckList() {
                postData('train/getPhysicalResultList').then((res) => {
                    if (res.res_code == 1) {
                        this.checkList = res.data
                        this.checkList.map((t) => {
                            t.content = JSON.parse(t.content)
                        })
                    }
                })
            },
            deleteList(i, it) {
                this.bodyInsDeleteID = it.id
                this.unCheckList.splice(i, 1)
            },
            handleImgs(type) {
                return type === 'Picture' ? this.imgs : type === 'Video' ? this.videoImg : type === 'Audio' ? this.audioImg : ''
            },
            handleTitle(t, i) {
                return t.title || `检查结果${i + 1}`
            },
            // 解读事件
            reading() {
                this.unscrambleShow = true
                if (document.getElementById('audio')) {
                    let audio = document.getElementById('audio')
                    audio.pause()
                }
            },
            // 解读成功事件
            unsolvedModal(val) {
                this.unscrambleShow = val
                this.isShow = !val
                this.isNecessary = !val
                this.attributesAll.isNecessary = !val
            },
            // 关闭解读事件
            closeModal(boolean) {
                this.isShow = boolean
                this.unscrambleShow = boolean
                this.isNecessary = boolean
                this.attributesAll.isNecessary = boolean
                this.isReading = false
                this.result_media_url = ''
                this.result_media_type = ''
            },
            changeRight() {
                let marginLeft = this.$refs.changeMargin.style.marginLeft.split('p')[0]
                if (this.$refs.changeFather.offsetWidth - marginLeft + 68 > this.$refs.changeMargin.offsetWidth) {
                    this.$refs.changeMargin.style.marginLeft = this.$refs.changeFather.offsetWidth - this.$refs.changeMargin.offsetWidth + 'px'
                } else {
                    if (marginLeft) {
                        marginLeft = Number(marginLeft) - 68
                        this.$refs.changeMargin.style.marginLeft = marginLeft + 'px'
                    } else {
                        this.$refs.changeMargin.style.marginLeft = '-1.36rem'
                    }
                }
            },
            changeLeft() {
                let marginLeft = this.$refs.changeMargin.style.marginLeft.split('p')[0]
                if (marginLeft && Number(marginLeft) < -68) {
                    let marginLeft = Number(this.$refs.changeMargin.style.marginLeft.split('p')[0]) + 68
                    this.$refs.changeMargin.style.marginLeft = marginLeft + 'px'
                } else if (Number(marginLeft) < 0) {
                    this.$refs.changeMargin.style.marginLeft = '0rem'
                }
            },
            problemVal(val) {
                this.isReading = false
                this.unCheckList = [...this.unCheckList, val]
            },
            // 重置初始化参数
            resetBodyParams(){

            },
            problemValIns(val) {
                getData('train/getPhysicalExaminationResult', {
                    tool_region_id: val.id,
                    category_name: this.tool,
                    name: val.name
                }).then(res => {
                    if (res.res_code == 1) {
                        this.checkResultsList = res.data
                        if (this.checkResultsList.detail && this.checkResultsList.detail.length > 0) {
                            this.checkResultsList.detail.map((t) => {
                                let t1 = ''
                                if (t.result_media_url && t.result_media_url != null) {
                                    let url = t.result_media_url.split('/')
                                    let tit = url[url.length - 1].split('.')
                                    let reg = new RegExp("[\\u4E00-\\u9FFF]+", "g");
                                    t1 = reg.test(tit[0]) ? tit[0] : url[url.length - 2]
                                }
                                t.title = t1
                            })
                        }
                        // result_media_url
                        this.isReading = true
                        this.isNecessary = res.data.is_force_explain
                        this.attributesAll.isNecessary = res.data.is_force_explain
                        this.isShow = res.data.is_force_explain
                        // this.result_media_url = res.data[0].result_media_url
                        this.result_media_type = res.data.result_media_type
                        this.tool_region_id = res.data.tool_region_id
                        let str2 = val.name
                        if (!this.checkList.includes(str2)) {
                            this.checkList.push(val.name)
                        }
                    }
                })
            },
            getAddBasis(wid) {
                let w = wid || this.SECREEN_WIDTH;
                if (w) {
                    let d = w * .21 > 300 ? 300 : w * .21
                    if (d) {
                        this.bodyLeft = {'width': `${d}px`}
                        // this.bodyMain = {'width': `${w - d * 2}px`, 'height': `${this.SECREEN_HEIGTH - 80}px`}
                        this.bodyMain = {'width': `${w - d * 2}px`}
                    }
                }
            },
            setCheckResultsHeight() {
                this.checkResultsHeight = {'height': `${this.SECREEN_HEIGTH - 80}px`}
            }
        },
        mounted() {
            this.setCheckResultsHeight()
            this.getAddBasis()
            this.getCheckList()
        }
    }
</script>
<style scoped lang="less">
    @import "./index.less";

    .hint-font {
        color: rgb(162, 164, 176);
        font-size: 0.64rem;
        font-family: 'serif';
    }

    .body-main-title {
        width: 100%;
        font-family: PingFangSC-Medium;
        font-size: 0.36rem;
        color: #474C63;
        margin-bottom: 0.4rem;
    }

    /deep/ .collapse-body {
        .ivu-icon-ios-arrow-forward {
            font-size: 0.32rem;
            position: relative;
            top: -0.04rem;
        }
    }

    .collapse-title {
        font-family: PingFangSC-Medium;
        font-size: 0.32rem;
    }

    .collapse-title-img {
        position: relative;
        top: 0.04rem;
        left: 0.4rem;
    }

    .collapse-video:focus, .collapse-audio:focus {
        outline: none;
    }
</style>
