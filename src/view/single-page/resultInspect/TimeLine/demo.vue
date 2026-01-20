<template>
    <div ref="timeLineContent">
        <!--接诊-->
        <div v-if="content.diagnose_type == 'start'" class="time-line-content">
            <div class="line-color" :style="receiveColor"></div>
            <div class="line-type">接诊</div>
            <div class="line-content-row">
                <img v-if='content.patient_head_portrait_url' :src="content.patient_head_portrait_url"
                     alt="" class="line-content-img">
                <div class="line-content-symptom">症状：{{content.symptom}}</div>
            </div>
        </div>
        <!--问诊-->
        <div class="Interrogation-content" v-else-if="content.diagnose_type == 'basis' && content.type == 1">
            <div :style="interrogationStyl" class="inter-content-main" ref="inquiry"
                 :class="interrogationOpens?'time-line-content-Interrogation':'time-line-content'">
                <div class="line-type-2">问诊 <span class="type-childs">{{content.type_child}}</span></div>
                <div v-if="content.content">
                    <div v-if="!interrogationOpens" class="line-content-say-row">
                        <div ref="requiry_content" class="line-content-say-row-text" v-if="content.content">
                            <span v-if="content.content.question">我：{{content.content.question}}</span>
                            <span v-if="content.content.answer">{{docName}}：{{content.content.answer}}</span>
                        </div>
                    </div>
                    <div>
                        <div v-if="interrogationOpens" class="line-content-say-column">
                            <span v-if="content.content.question">我：{{content.content.question}}</span>
                            <span v-if="content.content.answer">{{docName}}：{{content.content.answer}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="inquiry_open" class="timeline-open" @click="openList(1)"
                 v-text="retract[interrogationOpens]"></div>
        </div>
        <!--拟诊-->
        <div class="Interrogation-content" v-else-if="content.diagnose_type == 'quasi_diagnose'">
            <div :style="quasiOpens ? quasiStylOpen : quasiStyl" class="time-line-content">
                <div class="line-color" :style="planColor"></div>
                <div class="line-type">拟诊</div>
                <div v-if="!quasiOpens&&content" class="line-content-row">
                    <div v-if="content.type" v-text="decideTypes(content.type)"></div>
                    <div style="margin: 0 0.2rem;">{{content.case_diagnosis_name}}</div>
                </div>
                <div v-if="quasiOpens" style="width: calc(100% - 36px)">
                    <div class="line-content-row">
                        <div v-if="content.type" v-text="decideTypes(content.type)"></div>
                        <div style="margin: 0 0.2rem;">{{content.case_diagnosis_name}}</div>
                    </div>
                    <div v-for="(item, index) in JSON.parse(content.basis)" :key="index" class="interrogation-list">
                        <div class="interrogation-list-content" :style="interrogationStyl">
                            <div class="basis-line-content-row-img-box">
                                <img :src="decideImg(item.state)" alt="" class="basis-line-content-row-img" style="margin-right: 0.2rem;">
                            </div>
                            <div v-if="item.type == 1">问诊： </div>
                            <div v-if="item.type == 1" style="width: calc(100% - 84px)">
                                <div class="basis-line-content-row-content">
                                    <div>问：</div>
                                    <div class="basis-line-content-row-font">{{item.content.question}}</div>
                                </div>
                                <div class="basis-line-content-row-content">
                                    <div>答：</div>
                                    <div class="basis-line-content-row-font">{{item.content.answer}}</div>
                                </div>
                            </div>
                            <div v-if="item.type == 2" style="width: 100%;">
                                <div>
                                    <span>体格检查： {{item.content.name}}</span>
                                    <span v-if="item.content.result[0].result_media_type=='Audio'&&item.content.result[0].detail[0].result_media_url">
                                         <img v-for="(item2, index2) in item.content.result[0].detail" :key="index2" class="detail-audio-img" :src="audioImg"
                                              @click="baseAutodio(item.type,item2.result_media_url,item,item2)"/>
                                    </span>
                                </div>
                                <div style="width: 100%;" v-for="(item2, index2) in item.content.result[0].detail" :key="index2">
                                    <img style="width: 100%; max-width: 14rem" v-if="item2.result_media_type == 'Picture'" :src="imgUrl + item2.result_media_url" alt="">
                                    <div v-if="item2.result_media_type == 'None'" style="white-space: initial">
                                        {{item.content.result[0].result_text}}
                                    </div>
                                    <video style="width: 100%; max-width: 14rem" v-if="item2.result_media_type == 'Video'" :src="imgUrl + item2.result_media_url" controls></video>
                                </div>
                            </div>
                            <div v-if="item.type == 3">
                                <div>辅助检查： {{item.content.name}}</div>
                                <div v-if="item.content.detail&&item.content.detail.length>0">
                                    <div v-if="item.content.type == 'ImageData' || item.content.type == 'ExaminationReport'"
                                         style=" position: relative;"
                                         :style="item.content.type == 'ImageData' ? ExaminationWid_1 : ExaminationWid">
                                        <div v-if="item.content.type == 'ImageData'" class="image-data2">
                                            <iframe v-if="item.content.type == 'ImageData'" class="image-data-iframe"
                                                    :src='fileUrl+item.content.detail[0].report' width='100%'
                                                    height='100%' frameborder='1'/>
                                        </div>
                                        <ExaminationReport class="basis-examination-report" v-if="item.content.type == 'ExaminationReport'"
                                                           :tableData="item.content.detail"></ExaminationReport>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="content.open" class="timeline-open" @click="openList(2)"
                 v-text="retract[quasiOpens]"></div>
        </div>
        <!--依据-->
        <div class="Interrogation-content-basis" v-else-if="content.type == '依据'">
            <div class="Interrogation-content-basis-item" v-for="(item, index) in content.content" :key="index"
                 :style="item.basisStyl">
                <div class="line-type-2">
                    <span>{{item.type}}</span>
                    <span class="type-childs type-childs-basis">{{content.type_child}}</span>
                </div>
                <div :class="item.basisOpens?'basis-main-2':'basis-main'">
                    <div v-if="!item.basisOpens" class="basis-line-content-row">
                        <img :src="decideImg(item.arr[0].state)" alt="" class="basis-line-content-row-img">
                        <div style="margin: 0 0.2rem;" v-if="item.arr[0].type">{{handleType(item.arr[0].type)}}：</div>
                        <div v-if="item.arr[0]&&item.arr[0].content" class="basis-line-content-text-2"
                             :class="item.arr[0].type?'':'basis-line-content-type'">
                            <span v-if="item.arr[0].content.question">{{item.arr[0].content.question}}{{item.arr[0].content.answer}}</span>
                            <span>{{item.arr[0].content.name}}</span>
                            <img v-if="item.arr[0].content.result_media_type&&item.arr[0].content.result_media_type=='Audio'&&item.arr[0].content.detail[0].result_media_url"
                                 class="detail-audio-img" :src="audioImg"
                                 @click="baseAutodio(content.type,item.arr[0].content.detail[0].result_media_url,item.arr[0],item.arr[0].content.detail[0])"/>
                        </div>
                    </div>
                    <div class="Interrogation-basis-content-row" v-if="item.basisOpens" :style="item.basisStyl">
                        <div class="basis-line-content-row-open2" v-for="(item1, index1) in item.arr" :key="index1">
                            <img :src="decideImg(item1.state)" alt="" class="basis-line-content-row-img-open">
                            <div style="margin: 0 0.2rem;" v-if="item1.type">{{handleType(item1.type)}}：</div>
                            <div v-if="item1.content" class="basis-line-content-text"
                                 :class="item1.type?'':'basis-line-content-type'">
                                <span v-if="item1.content.question">{{item1.content.question}}</span>
                                <span v-if="item1.content.answer">{{item1.content.answer}}</span>
                                <div v-if="item1.content.result_media_type!='Audio'">{{item1.content.name}}</div>
                                <div v-if="item1.content.detail&&item1.content.detail.length>0">
                                    <div v-if="item1.content.type == 'ImageData' || item1.content.type == 'ExaminationReport'"
                                         style=" position: relative;"
                                         :style="item1.content.type == 'ImageData' ? ExaminationWid_1 : ExaminationWid">
                                        <div v-if="item1.content.type == 'ImageData'" class="image-data2">
                                            <iframe v-if="item1.content.type == 'ImageData'" class="image-data-iframe"
                                                    :src='fileUrl+item1.content.detail[0].report' width='100%'
                                                    height='100%' frameborder='1'/>
                                        </div>
                                        <ExaminationReport class="basis-examination-report"
                                                           v-if="item1.content.type == 'ExaminationReport'"
                                                           :tableData="item1.content.detail"></ExaminationReport>
                                    </div>
                                    <div v-else v-for="(t,i) in item1.content.detail" :key="i">
                                        <span v-if="item1.content.result_media_type=='Audio'">{{item1.content.name}}</span>
                                        <div v-if="t.result_media_type == 'Picture'" v-text="handleTitle(t,i)"></div>
                                        <img v-if="item1.content.result_media_type=='Audio'&&t.result_media_url"
                                             class="detail-audio-img" :src="audioImg"
                                             @click="baseAutodio(content.type,t.result_media_url,content,t)"/>
                                        <div class="line_result_report_url" v-if="t.result_media_type == 'Picture'">
                                            <img class="line_result-img line_result-img-mb"
                                                 :src="imgUrl+t.result_media_url"/>
                                        </div>
                                        <div v-if="t.result_media_type&&t.result_media_type =='Video'&&t.result_media_url">
                                            <video controls class="line_result-img-margin auxiliary-result-media-type"
                                                   :src="imgUrl+t.result_media_url"></video>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <span v-if="item.open" class="timeline-open2 timeline-open" @click="openList(3,item)"
                      v-text="retract[item.basisOpens]"></span>
            </div>
        </div>
        <!--辅助检查-->
        <div class="auxiliary-content" v-else-if="content.diagnose_type == 'basis' && content.type == 3">
            <div :style="auxiliaryStyl" class="auxiliary-line-content-inter auxiliary-inter-wid">
                <div class="line-color" :style="planColor"></div>
                <div class="auxiliary-content-row" style="overflow: hidden">
                    <div class="Interrogation-content-type"><span
                            class="line-type-interrogation">辅助检查</span></div>
                    <div class="Interrogation-content-main">
                        <div>{{content.content.name}}</div>
                        <div class="line_result_report_url-2" v-if="auxiliaryOpens">
                            <div v-if="content.content.detail.length>0"
                                 :style="content.content.type == 'ExaminationReport' ? auxiliaryImgWid : auxiliaryImgWid_1">
                                <ExaminationReport v-if="content.content.type == 'ExaminationReport'"
                                                   :tableData="content.content.detail"></ExaminationReport>
                                <div v-if="content.content.type == 'ImageData'" class="image-data" style="text-align: center">
                                    <img style="height:100%" :src="'http://sfile.9mededu.com/mtt/Data/main/Cases/'+content.content.detail[0].report" alt="">
                                    <!-- <iframe class="image-data-iframe" :src='fileUrl+content.content.detail[0].report'
                                            width='100%' height='100%' frameborder='1'/> -->
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="content.content.open" class="timeline-open" @click="openList(4)"
                 v-text="retract[auxiliaryOpens]"></div>
        </div>
        <!--体格检查-->
        <div class="auxiliary-content" v-else-if="content.diagnose_type == 'basis' && content.type == 2">
            <div :style="physicalStyl" class="auxiliary-line-content-inter">
                <div class="line-color" :style="receiveColor"></div>
                <div class="line-type-phy">体格检查</div>
                <div class="auxiliary-content-row" style="overflow: hidden">
                    <div class="Interrogation-content-main">
                        <div @click="seePhysicalRes(content)"
                             :class=" content.content.result_media_type == 'None' ? 'line-content-symptom-phy-act' : 'line-content-symptom-phy'">
                            <span v-if="content.type_child"> {{content.type_child}}: </span>
                            {{content.content.name}}
                            <span v-if="content.content.result && content.content.result[0].detail.length>0&&content.content.result[0].result_media_type =='Audio'">
                                <img v-for="(item, index) in content.content.result[0].detail" :key="index" class="detail-audio-img" :src="audioImg"
                                     @click="baseAutodio(content.type,item.result_media_url,content,item)"/>
                            </span>
                        </div>
                        <div v-for="(item, index) in content.content.result" :key="index">
                            <div v-if="physicalExamOpens&&item.detail.length>0">
                                <div v-for="(t,i) in item.detail" :key="i">
                                    <!-- <span v-if="t.result_media_type == 'Picture'" v-text="handleTitle(t,i)"></span> -->
                                    <div class="line_result_report_url" v-if="t.result_media_type == 'Picture'">
                                        <img class="line_result-img line_result-img-mb" :src="imgUrl+t.result_media_url"/>
                                    </div>
                                    <video controls
                                           v-if="t.result_media_type&&t.result_media_type =='Video'&&t.result_media_url"
                                           class="line_result-img-margin auxiliary-result-media-type"
                                           :src="imgUrl+t.result_media_url"></video>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div v-if="content.content.open" class="timeline-open" @click="openList(5)"
                 v-text="retract[physicalExamOpens]"></div>
        </div>
        <!--解读/解答-->
        <div class="Interrogation-content"
             v-else-if="content.diagnose_type == 'unscramble'">
            <div :style="unscrambleStyl1" class="time-line-content">
                <div class="line-type-2">{{content.type == 1 ? '问诊解读' : content.type == 2 ? '体格检查解读' : '辅助检查解读'}}</div>
                <div class="line-content-row">
                    <div v-if="!unscrambleOpens1" class="line-content-symptom-phy line-content-symptom-un1">
                        <span v-if="content.content.label"> {{content.content.label}}：</span>
                        {{content.content.content}}
                        <span class="degree-of-conviction" v-if="content.content.radio">诊断的确信程度：{{content.content.radio}}</span>
                    </div>
                    <div v-if="unscrambleOpens1" class="line-content-symptom-unscramble">
                        <span v-if="content.content.label"> {{content.content.label}}：</span>
                        {{content.content.content}}
                        <span v-if="content.content.radio">诊断的确信程度：{{content.content.radio}}</span>
                    </div>
                </div>
            </div>
            <div v-if="content.content.open" class="timeline-open" @click="openList(6)"
                 v-text="retract[unscrambleOpens1]"></div>
        </div>
        <modal-icon :icon-modal-show="bodyImgModalShow" :icon-val="imgVal" @close-modal="imgModal"/>
    </div>
</template>
<script>
    import types from '@/types'
    import img1 from '_static/Icon/37-2.png'
    import img2 from '_static/Icon/37-3.png'
    import img3 from '_static/Icon/37-5.png'
    import Url from '_conf/media'
    import audioImg from '_static/Icon/15-audio.png'
    import videoImg from '_static/Icon/video-play.png'
    import {mapState} from 'vuex'
    import $allAudio from '@/NewVue'
    import clgVue from '../../../../components/newHeader/index.vue';
    import imgUrl from '_conf/media'
    import fileUrl from '_conf/officeapps'
    import tableMixins from '_c/examination-report/table-mixins'
    import $UpDatedResultInspect from '@/NewVue'
    import ModalIcon from '../../Interrogation/QuasiDiagnosis/FindRecord/IconModal/index.vue'

    export default {
        mixins: [tableMixins],
        name: "index",
        components: {ModalIcon},
        props: {
            content: {...types.PropsObject()},
            keyx: {...types.PropsNumber()}
        },
        data() {
            return {
                imgUrl, fileUrl,
                bodyImgModalShow: false,
                imgVal: {},
                auxiliaryOpens: false,
                quasiOpens: false,
                interrogationOpens: false,
                physicalExamOpens: false,
                unscrambleOpens1: false,
                possible: '',
                receiveColor: '',
                planColor: '',
                img1, img2, img3,
                interrogationStyl: {},
                quasiStyl: {},
                quasiStylOpen: {},
                auxiliaryStyl: {},
                basisLineTextStyl: {},
                physicalStyl: {},
                unscrambleStyl1: {},
                Url,
                auxiliaryImgWid: {},
                auxiliaryImgWid_1: {},
                retract: {'true': '收起', 'false': '展开'},
                docName: JSON.parse(localStorage.getItem('InterrogationName')).patient_name,
                screenWid: null,
                autoplay: false,
                baseAudioClass: '',
                audioImg,
                ExaminationWid: {},
                ExaminationWid_1: {},
                currentAudioPlay: {},
                inquiry_open: false
            }
        },
        created() {
            this.decide()
        },
        computed: {
            ...mapState(['SECREEN_WIDTH'])
        },
        watch: {
            SECREEN_WIDTH(_new) {
                if (_new) {
                    this.setW()
                    this.decide()
                    this.$forceUpdate()
                }
            }
        },
        beforeDestroy() {
            this.decide = null;
            this.$refs.timeLineContent = null;
            this.setW = null;
            this.setMaxWid = null;
            this.openList = null;
        },
        methods: {
            details0(content) {
                return content.content.result[0].detail[0]
                JSON.parens
            },
            imgModal(val) {
                this.bodyImgModalShow = val
            },
            seePhysicalRes(content) {
                let t = content.content
                if (t && t.result_media_type == 'None') {
                    this.imgVal = t
                    this.bodyImgModalShow = true
                }
            },
            inquiry_show() {
                return document.querySelector(".inter-content-main").clientWidth == inquiry_open ? true : false
            },
            handleType(t) {
                return this.$config.typeText(t)
            },
            handleTitle(t, i) {
                return this.$config.handleTitle(t, i)
            },
            // 处理音频
            baseAutodio(type, url, it, t) {
                console.log(type, url, it, t)
                let id = it.id + '' + t.id
                let currentAudioPlay = {type: type + '诊断分析', url, id: +(id)}
                $allAudio.$emit('all-audio-play', currentAudioPlay)
            },
            setWid(opens) {
                return opens ? `auto` : 'auto';
            },
            setHei(opens) {
                return opens ? 'auto' : '1rem';
            },
            //处理  展开/收起
            openList(type, item) {
                let wids = null, heis = null
                let wid = this.SECREEN_WIDTH;
                let w = wid * .21 > 300 ? wid - 300 : wid * .79
                switch (type) {
                    case 1:
                        this.interrogationOpens = !this.interrogationOpens
                        wids = this.setWid(this.interrogationOpens);
                        heis = this.setHei(this.interrogationOpens);
                        this.$nextTick(() => {
                            this.setMaxWid(this.SECREEN_WIDTH, '.line-content-say-row-text', 2)
                        })
                        break;
                    case 2:
                        this.quasiOpens = !this.quasiOpens
                        wids = this.setWid(this.quasiOpens);
                        heis = this.setHei(this.quasiOpens);
                        break;
                    case 3:
                        let list = this.content.content;
                        if (list instanceof Array) {
                            list.map((it, k) => {
                                if (it.id === item.id) {
                                    it.basisOpens = !it.basisOpens
                                    wids = it.basisOpens ? `${w - 276}px` : this.setWid(it.basisOpens);
                                    // wids = this.setWid(it.basisOpens);
                                    heis = this.setHei(it.basisOpens);
                                    let flex = it.basisOpens ? {
                                        'display': 'flex',
                                        'flexDirection': 'column'
                                    } : {'display': 'inline-flex', 'flexWrap': 'nowrap'}
                                    let styls = {'maxWidth': `${w - 276}px`, 'width': wids, 'height': heis, ...flex};
                                    it.basisStyl = styls
                                    list.splice(k, 1, it)
                                }
                            })
                        }
                        this.$nextTick(() => {
                            this.content.content = list
                            this.setMaxWid(this.SECREEN_WIDTH, '.basis-line-content-text-2', 3, '.type-childs-basis')
                            this.setMaxWid(this.SECREEN_WIDTH, '.basis-result-media-type', 32, '.type-childs-basis')
                        })
                        break;
                    case 4:
                        this.auxiliaryOpens = !this.auxiliaryOpens
                        wids = this.auxiliaryOpens ? `${w - 276}px` : this.setWid(this.auxiliaryOpens);
                        heis = this.setHei(this.auxiliaryOpens);
                        break;
                    case 5:
                        this.physicalExamOpens = !this.physicalExamOpens
                        wids = this.setWid(this.physicalExamOpens);
                        heis = this.setHei(this.physicalExamOpens);
                        this.$nextTick(() => {
                            this.setMaxWid(this.SECREEN_WIDTH, '.auxiliary-result-media-type', 5)
                        })
                        break;
                    case 6:
                        this.unscrambleOpens1 = !this.unscrambleOpens1
                        wids = this.setWid(this.unscrambleOpens1);
                        heis = this.setHei(this.unscrambleOpens1);
                        this.$nextTick(() => {
                            this.setMaxWid(this.SECREEN_WIDTH, '.line-content-symptom-un1', 6)
                        })
                        break;
                }
                let styl = {'maxWidth': `${w - 276}px`, 'width': wids, 'height': heis};
                this.interrogationStyl = styl
                this.quasiStyl = styl
                this.quasiStylOpen = {...styl, 'minWidth': `${w - 276}px`}
                this.auxiliaryStyl = styl
                this.auxiliaryImgWid = {'width': `${w - 406}px`};
                this.auxiliaryImgWid_1 = {'width': `${w - 406}px`, height: '12.7rem'}
                this.ExaminationWid = {'width': `${w - 476}px`};
                this.ExaminationWid_1 = {'width': `${w - 406}px`, height: '12.7rem'}
                this.physicalStyl = styl
                this.unscrambleStyl1 = styl
            },
            //计算字符长度
            setLength(arr) {
                let len = 0
                arr.forEach((it) => {
                    it = String(it)
                    if (it) len += it.length * 18
                })
                return len
            },
            //判断 open
            isOpen(d) {
                if (this.SECREEN_WIDTH) {
                    let len = this.setLength(d);
                    let bodyWidth = this.SECREEN_WIDTH;
                    let w = bodyWidth * 21 > 300 ? bodyWidth - 300 : bodyWidth * .79
                    if (len > w - 400) return true
                }
            },
            // 处理数据  open==true 有展开 false没有
            // this.content.content  判断是对象还是数组 分开处理
            decide() {
                let list = this.content.content;
                if (list) {
                    if (list instanceof Object) list.open = false
                    if (list.label || list.content) {
                        let text = list.radio ? '诊断的确信程度' : ''
                        let openss = this.isOpen([list.label, list.content, list.radio, text])
                        if (openss) list.open = openss
                    }
                    if (list.result_report_url && typeof list.result_report_url == 'string') {
                        list.result_report_url = JSON.parse(list.result_report_url)
                    }
                    if (list.result_report_url) list.open = true
                    if (list.result_media_url) list.open = true
                    if (list.result && list.result[0].result_media_type == 'Audio') list.open = false
                    if (list.result && list.result[0].result_media_type == 'Video') list.open = true
                    if (list.result && list.result[0].result_media_type == 'Picture') list.open = true
                    if (list.type == 'ExaminationReport') list.open = true
                    if (list.type == 'ImageData') list.open = true
                    if (list instanceof Array) {
                        let openL = null
                        if (list[0] && list[0].question) openL = this.isOpen([list[0].question, list[0].answer])
                        if (openL) list.open = openL
                        if (list.length > 1) list.open = true
                        list.map((it, k) => {
                            if (it.arr && Object.prototype.toString.call(it.arr) == '[object String]') it.arr = JSON.parse(it.arr)
                            if (it.arr) {
                                if (it.arr instanceof Array && it.arr.length > 0) {
                                    it.id = k + 1
                                    it.open = it.arr.length > 1
                                    it.basisOpens = false
                                    it.basisStyl = {}
                                    it.basisLineTextStyl = {}
                                    it.physicalStyl = {}
                                    it.arr.map((item) => {
                                        let opens = null
                                        if (item.content) {
                                            if (item.content.question) opens = this.isOpen([item.content.question, item.content.answer, item.type, item.operate, this.content.type_child])
                                            if (opens) it.open = opens
                                            if (item.content.result_report_url && typeof item.content.result_report_url == 'string') {
                                                item.content.result_report_url = JSON.parse(item.content.result_report_url)
                                            }
                                            if (item.content.result_report_url) it.open = true
                                            if (item.content.result_media_url && item.content.result_media_type) it.open = true
                                        }
                                    })
                                }
                            }
                        })
                    }
                }
                if (this.content.diagnose_type == 'start') {
                    let bg = {1: '#74C818', 2: '#FFA003', 3: '#FF5900'}
                    this.receiveColor = `background:${bg[this.content.degree]}`
                }
                if(this.content.diagnose_type == "quasi_diagnose") {
                    if(this.content.basis) this.content.open = true
                    let list0 = this.content;
                    let bg = {1: '#A876F9', 2: '#FFA003', 3: '#0AC7E6'}
                    this.planColor = `background:${bg[list0.type]}`
                }
            },
            decideTypes(t) {
                if (t) {
                    let type = t == 1 ? '主要' : t == 2 ? '次要' : '鉴别'
                    return `${type}诊断：`
                }
            },
            decideImg(img) {
                return img == 2 ? img1 : img === 1 ? img3 : img2
            },
            //设置最大宽度
            setMaxWid(bodyWidth, clas, type, clas2) {
                let contentMaxWidth = document.querySelectorAll(clas)
                let _this = this, h = null, wid = bodyWidth * .21 > 300 ? bodyWidth - 300 : bodyWidth * .79
                if (contentMaxWidth && contentMaxWidth.length > 0) {
                    contentMaxWidth.forEach((item, k) => {
                        if (type == 1) item.style.maxWidth = wid - 276 + 'px'
                        else if (type == 2) item.style.maxWidth = wid - 380 + 'px'
                        else if (type == 3 || type == 32) {
                            _this.$nextTick(() => {
                                h = document.querySelectorAll(clas2)[k] && document.querySelectorAll(clas2)[k].offsetWidth || h
                                let h1 = h ? (530 + h) : 530
                                if (type === 3) item.style.maxWidth = wid - h1 + 'px'
                                if (type === 32) item.style.width = wid * .9 - h1 + 'px'
                            })
                        } else if (type == 5) item.style.width = wid * .7 - 276 + 'px'
                        else if (type == 6) item.style.maxWidth = wid - 540 + 'px'
                    })
                }
            },
            setW() {
                this.setMaxWid(this.SECREEN_WIDTH, '.line-content-symptom-un1', 6)
                this.setMaxWid(this.SECREEN_WIDTH, '.line-content-say-row-text', 2)
                this.setMaxWid(this.SECREEN_WIDTH, '.inter-content-main', 1)
                this.setMaxWid(this.SECREEN_WIDTH, '.time-line-content', 1)
                this.setMaxWid(this.SECREEN_WIDTH, '.basis-main', 1)
                this.setMaxWid(this.SECREEN_WIDTH, '.basis-line-content-text-2', 3, '.type-childs-basis')
            }
        },
        mounted() {
            if (this.SECREEN_WIDTH) this.setW()
            $UpDatedResultInspect.$on('update-result-inspect', () => {
                this.setW && this.setW()
                this.decide && this.decide()
            })
            this.$nextTick(() => {
                let wid = this.SECREEN_WIDTH;
                let w = wid * .21 > 300 ? wid - 300 : wid * .79
                // this.inquiry_open = w - 276 <= (this.$refs.inquiry && this.$refs.inquiry.clientWidth)
                if(this.$refs.requiry_content) this.inquiry_open = Math.round(parseFloat(this.$refs.requiry_content.style.maxWidth.split(0, this.$refs.requiry_content.style.maxWidth.length - 2))) == this.$refs.requiry_content.offsetWidth
            })
        }
    }
</script>
<style scoped>
    @import "./index.css";

    /deep/ .ivu-timeline-item-content {
        padding: 0;
        margin: 0.02rem 0.02rem 0.2rem 0.48rem;
    }
</style>
