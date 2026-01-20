<template>
    <div class="page-main">
        <div class="page-slot">
            <slot></slot>
        </div>
        <div v-if="show" :class="handleClass">
            <div v-if="routePath1" class="guide-page-practice">
                <img v-if="guideDetails.patient_head_portrait_url" class="guide-details-img"
                     :src="guideDetails.patient_head_portrait_url" alt=""/>
                <p class="guide-details">
                    {{guideDetails.patient_name}}，{{guideDetails.patient_age}}，{{guideDetails.symptom}}。</p>
                <div v-show="guideDetails.frequency_index" class="guide-time">
                    <span style="margin-left: 81px;margin-right: 15px;">[</span>
                    <p>第{{guideDetails.frequency_index}}次诊疗</p>
                    <span style="margin-right: 81px;margin-left: 15px;">]</span>
                </div>    
                <p v-show="guideDetails.chief_complaint" class="guide-details guide-details2">{{guideDetails.chief_complaint}}</p>
                <div class="guide-bottom">
                    <div @click="closeShow" class="guide-details-btn">
                        返回
                    </div>
                    <div @click="toEnters" class="guide-details-btn1">
                        开始诊疗
                    </div>
                </div>
                
            </div>
            <div v-else class="guide-page-canvas">
                <canvas ref="guidePageCanvas" :width="canvasWidth" :height="SECREEN_HEIGTH">
                </canvas>
            </div>
        </div>
    </div>
</template>
<script>
    import types from '@/types'
    import {mapState} from 'vuex'
    import Interrogation1 from '_static/guided/Interrogation1.png'
    import Interrogation2 from '_static/guided/Interrogation2.png'
    import Interrogation3 from '_static/guided/Interrogation3.png'
    import supplementaryExam3 from '_static/guided/supplementary-exam3.png'
    import analysis1 from '_static/guided/analysis1.png'
    import analysis2 from '_static/guided/analysis2.png'
    import analysis3 from '_static/guided/analysis3.png'
    import therapy2 from '_static/guided/therapy2.png'
    import supplementaryExam2 from '_static/guided/supplementaryExam2.png'

    import InterrogationBg from '_static/guided/bg/interrogation-bg.png'
    import physicalExam from '_static/guided/bg/physical-exam.png'
    import assistInspect from '_static/guided/bg/assist-inspect.png'
    import resultInspect from '_static/guided/bg/result-inspect.png'
    import resultTreat from '_static/guided/bg/result-treat.png'

    import enter from '_static/guided/enter.png'
    import {getData} from '@/api/data'
    import imgUrl from '_conf/media'

    export default {
        props: {
            show: types.PropsBoolean(),
            guideDetails: types.PropsObject()
        },
        data() {
            return {
                imgUrl,
                list1: ['第一步：选择问题，对患者进行提问', '第二步：添加你的拟诊', '第三步：进行下一步治疗'],
                list2: ['第一步：选择检查部位', '第二步：添加拟诊依据', '第三步：进行下一步治疗'],
                list3: ['第一步：选择辅助检查项', '第二步：对已选检查项进行检查', '第三步：进行下一步治疗'],
                list4: ['第一步：查看诊断记录', '第二步：整理拟诊列表', '第三步：进行下一步治疗'],
                list5: ['第一步：选择治疗项目', '第二步：添加后应用治疗方案', '第三步：进行下一步治疗'],
                stepList: [],
                canvasWidth: 0,
                Interrogation1, Interrogation2, Interrogation3,
                supplementaryExam3, supplementaryExam2,
                enter, InterrogationBg, physicalExam, assistInspect, resultTreat,
                resultInspect,
                analysis1, analysis2, analysis3,
                therapy2,
                mainStyl: {},
                guideState: 0,
                path: this.$route.path || ''
            }
        },
        computed: {
            ...mapState(['SECREEN_WIDTH', 'SECREEN_HEIGTH']),
            routePath1() {
                return this.$route.path === '/thinking-training'
            },
            handleClass() {
                return this.show ? 'guide-page-bg' : ''
            }
        },
        mounted() {
            this.getW()
        },
        watch: {
            $route(_new) {
                this.path = _new
                if (_new.path == '/home') this.$emit('close-guide')
                if (this.show) this.handlsShow()
            },
            SECREEN_WIDTH(_new) {
                // this.canvasWidth = _new
                this.getW()
                if (_new) this.handlsShow()
            },
            SECREEN_HEIGTH(_new) {
                if (_new) this.handlsShow()
            },
            show(_new) {
                if (_new) this.handlsShow()
            }
        },
        methods: {
            getW(){
                this.$nextTick(() => {
                    let doc = document.querySelector('.guide-page-canvas');
                    if(doc) this.canvasWidth = doc.offsetWidth
                    this.handlsShow()
                })
            },
            toEnters() {
                this.$emit('to-enter', this.guideDetails)
            },
            toEnters2() {
                this.$emit('to-enter', this.guideState)
                this.mainStyl = {}
            },
            routePath2() {
                if (this.$route.path.includes('exercise')) return this.$route.path.split('/')[3]
            },
            setStep(url, d) {
                this.stepList = [url, ...d]
                this.$nextTick(() => {
                    this.setCanvas()
                })
            },
            setStepList() {
                let url = this.routePath2()
                if (url) {
                    switch (url) {
                        // 练习引导页
                        // 问诊
                        case 'interrogation':
                            this.setStep(url, this.list1)
                            this.guideState = 1;
                            break;
                        /* 体格检查 */
                        case 'bodyInspect':
                            this.setStep(url, this.list2)
                            this.guideState = 2
                            break;
                        /* 辅助检查 */
                        case 'assistInspect':
                            this.setStep(url, this.list3)
                            this.guideState = 3
                            break;
                        // 诊断分析
                        case 'resultInspect':
                            this.setStep(url, this.list4)
                            this.guideState = 4
                            break;
                        // 处置治疗
                        case 'resultTreat':
                            this.setStep(url, this.list5)
                            this.guideState = 5
                            break;
                    }
                }
            },
            handlsShow() {
                this.setStepList();
            },
            obtainBtnX(n) {
                let w = this.canvasWidth;
                const R = this.$config.getRem()
                return w * .79 + (w * .21 - (n / 50 * R)) / 2
            },
            obtainBtnX2(w) {
                let l = w * .21 > 300 ? 300 : w * .21;
                console.log(w,l)
                return w - l
            },
            obtainBtnX3(w) {
                let l = w * .21 > 300 ? 300 : w * .21;
                let m = w - 2 * l
                const R = this.$config.getRem()
                return w - m / 2 - l - 2 * R
            },
            rightColW(w) {
                const R = this.$config.getRem()
                let n1 = w * .21 > 300 ? 300 : w * .21
                let n2 = n1 * 50 / 38
                return R == 50 ? n1 : n2;
            },
            isQuasiList() {
                // return getData('train/getQuasiDiagnosis').then((res) => {
                //     return res.data
                // })
            },
            setCanvas() {
                let canvas = this.$refs.guidePageCanvas;
                if (canvas) {
                    let ctx = canvas.getContext("2d");
                    let w = this.canvasWidth, h = this.SECREEN_HEIGTH;
                    console.log("当前canvas狂傲",w,h)
                    let type = this.stepList[0]
                    // ctx.beginPath();
                    ctx.clearRect(0, 0, w, h)
                    ctx.fillStyle = 'rgba(0,0,0,0.7)';
                    ctx.fillRect(0, 0, w, h);
                    // ctx.fill();
                    // ctx.closePath();
                    ctx.font = '0.56rem xiaokaolati';
                    //插入 虚线框、挖空、指向、文字
                    const R = this.$config.getRem()
                    let setN = (num) => {
                        return num / 50 * R
                    }
                    let pageCanvass = (line, clear, img, imgpos, text, tpos) => {
                        //虚线
                        ctx.setLineDash([5]);
                        ctx.lineWidth = 2;
                        ctx.rect(line.x, setN(line.y), setN(line.x2), setN(line.y2));
                        ctx.strokeStyle = '#fff';
                        ctx.stroke();
                        //挖空
                        ctx.clearRect(clear.x, setN(clear.y), setN(clear.x2), setN(clear.y2));
                        //指向
                        let imageObj = new Image();
                        imageObj.src = img;
                        imageObj.onload = function () {
                            ctx.drawImage(imageObj, imgpos.x, setN(imgpos.y), imgpos.x2, setN(imgpos.y2));
                        };
                        //插入文字
                        ctx.fillStyle = '#fff';
                        ctx.fillText(text, tpos.x, setN(tpos.y));
                    }
                    //点击进入
                    let imgc = new Image();
                    let imgTop = w < 1385 ? .68 : .83
                    imgc.src = this.enter; 
                    let enterW = this.SECREEN_HEIGTH == 741 ? 0.58 : imgTop
                    imgc.onload = function () {
                        ctx.drawImage(imgc, w * .44, h * enterW, 170, 70);
                    };
                    ctx.fillStyle = '#fff';
                    let fillTextXs = (R == 50 ? w * .44 : w * .455) + setN(30)
                    ctx.fillText('我知道了', fillTextXs, h * enterW + 40);
                    canvas.onclick = (e) => {
                        let area = this.$config.getEventPosition(e)
                        if (w * .44 < area.x && area.x < (w * .44 + 170) && (h * enterW) < area.y && area.y < (h * enterW + 70)) {
                            this.toEnters2()
                        }
                    }

                    let clearCanvas = (x, y, x2, y2) => {
                        ctx.beginPath();
                        ctx.clearRect(x, setN(y), x2, setN(y2));
                        ctx.fillStyle = 'rgba(0,0,0,0.7)';
                        ctx.fillRect(x, setN(y), x2, setN(y2));
                        ctx.fill();
                        ctx.closePath();
                    }
                    let setY = (n) => {
                        return R == 50 ? n : n + 10
                    }
                    let interrogationW = w < 1368 ? setN(247) : setN(217)
                    switch (type) {
                        /* 问诊 */
                        case 'interrogation':
                            //问诊 第一步
                            pageCanvass(
                                {x: setN(13), y: setY(165), x2: w * .192, y2: 54},
                                {x: setN(23), y: setY(175), x2: w * .18, y2: 34},
                                this.Interrogation1, {x: w * .09, y: setY(219), x2: 102, y2: setY(109)},
                                this.stepList[1], {x: w * .09 + 110, y: setY(328)}
                            )
                            //问诊 第二步
                            pageCanvass(
                                {x: this.obtainBtnX(180) - 10, y: 328, x2: 200, y2: 64},
                                {x: this.obtainBtnX(180), y: 338, x2: 180, y2: 44},
                                this.Interrogation2, {x: this.obtainBtnX(180) - setN(121), y: 360, x2: 111, y2: 131},
                                this.stepList[2], {x: this.obtainBtnX(180) - setN(291), y: 531}
                            )
                            //问诊 第三步
                            pageCanvass(
                                {x: w - setN(115), y: 2, x2: 100, y2: 56},
                                {x: w - setN(105), y: 12, x2: 80, y2: 36},
                                this.Interrogation3, {x: w - interrogationW, y: 30, x2: 102, y2: 94},
                                this.stepList[3], {x: w - setN(380), y: 154}
                            )
                            break;
                        /*  体格检查  */
                        case 'bodyInspect':
                            pageCanvass(
                                {x: setN(13), y: setY(155), x2: this.rightColW(w) - setN(20), y2: 54},
                                {x: setN(23), y: setY(165), x2: this.rightColW(w) - setN(40), y2: 34},
                                this.Interrogation1, {x: w * .09, y: setY(209), x2: 102, y2: 109},
                                this.stepList[1], {x: w * .09 + 110, y: setY(328)}
                            )
                            this.isQuasiList().then((res) => {
                                if (res && res.length > 0) {
                                    let len = res[0].basis ? JSON.parse(res[0].basis).length : 0
                                    let hei = len ? len * 42 + 200 : 180
                                    pageCanvass(
                                        {x: this.obtainBtnX2(w), y: hei, x2: this.rightColW(w), y2: 60},
                                        {
                                            x: this.obtainBtnX2(w) + setN(10),
                                            y: hei + 10,
                                            x2: this.rightColW(w) - setN(20),
                                            y2: 40
                                        },
                                        this.supplementaryExam2, {
                                            x: this.obtainBtnX2(w) + 40,
                                            y: hei + 60,
                                            x2: setN(74),
                                            y2: 76
                                        },
                                        this.stepList[2], {x: this.obtainBtnX2(w) - setN(255), y: hei + 136}
                                    )
                                    isPageCanvasStepBody()
                                } else {
                                    this.stepList[3] = this.stepList[3].replace('三', '二')
                                    isPageCanvasStepBody()
                                }
                            })
                            let isPageCanvasStepBody = () => {
                                clearCanvas(w - setN(500), 1, setN(500), 170)
                                pageCanvass(
                                    {x: w - setN(115), y: 2, x2: 100, y2: 56},
                                    {x: w - setN(105), y: 12, x2: 80, y2: 36},
                                    this.supplementaryExam3, {x: w - setN(217), y: 30, x2: setN(102), y2: 94},
                                    this.stepList[3], {x: w - setN(380), y: 154}
                                )
                            }
                            break;
                        /* 辅助检查 */
                        case 'assistInspect':
                            pageCanvass(
                                {x: setN(13), y: setY(165), x2: this.rightColW(w) - 20, y2: 54},
                                {x: setN(23), y: setY(175), x2: this.rightColW(w) - 40, y2: 34},
                                this.Interrogation1, {x: w * .09, y: 219, x2: 102, y2: 109},
                                this.stepList[1], {x: w * .09 + 110, y: 328}
                            );
                            let assistInspectW = w < 1368 ? setN(157.5) : setN(150);
                            let assistInspectW2 = w < 1368 ? setN(149.5) : setN(142);
                            console.log(assistInspectW,assistInspectW2)
                            pageCanvass(
                                {x: this.obtainBtnX2(w) - assistInspectW, y: 73, x2: 130, y2: 56},
                                {x: this.obtainBtnX2(w) - assistInspectW2, y: 83, x2: 110, y2: 36},
                                this.supplementaryExam3, {
                                    x: this.obtainBtnX2(w) - setN(252),
                                    y: 101,
                                    x2: setN(102),
                                    y2: 94
                                },
                                this.stepList[2], {x: this.obtainBtnX2(w) - setN(452), y: 245}
                            );
                            pageCanvass(
                                {x: w - setN(115), y: 2, x2: 100, y2: 56},
                                {x: w - setN(105), y: 12, x2: 80, y2: 36},
                                this.supplementaryExam3, {x: w - setN(217), y: 30, x2: setN(102), y2: 94},
                                this.stepList[3], {x: w - setN(380), y: 174}
                            );
                            break;
                        /* 诊断分析 */
                        case 'resultInspect':
                            let resultInspectW = this.obtainBtnX2(w) < 1380 ? 1380 : this.obtainBtnX2(w)
                            pageCanvass(
                                {x: setN(65), y: 206, x2: (resultInspectW - 110) / 2, y2: 66},
                                {x: setN(73), y: 214, x2: (resultInspectW - 110) / 2 - 16, y2: 50},
                                this.analysis1, {x: (resultInspectW - 110) / 4, y: 272, x2: 94, y2: 102},
                                this.stepList[1], {x: (resultInspectW - 110) / 4 + 112, y: 380}
                            );
                            this.isQuasiList().then((res) => {
                                if (res && res.length > 0) {
                                    let len = res[0].basis ? JSON.parse(res[0].basis).length : 0
                                    let hei = len ? len * 42 + 200 : 180
                                    pageCanvass(
                                        {x: this.obtainBtnX2(w), y: hei, x2: this.rightColW(w), y2: 60},
                                        {
                                            x: this.obtainBtnX2(w) + setN(10),
                                            y: hei + 10,
                                            x2: this.rightColW(w) - setN(20),
                                            y2: 40
                                        },
                                        this.supplementaryExam2, {
                                            x: this.obtainBtnX2(w) + 40,
                                            y: hei + 60,
                                            x2: setN(74),
                                            y2: 76
                                        },
                                        this.stepList[2], {x: this.obtainBtnX2(w) - setN(255), y: hei + 136}
                                    )
                                    isPageCanvasStep()
                                } else {
                                    this.stepList[3] = this.stepList[3].replace('三', '二')
                                    isPageCanvasStep()
                                }
                            })
                            let isPageCanvasStep = () => {
                                clearCanvas(w - setN(500), 1, setN(500), 110)
                                pageCanvass(
                                    {x: w - setN(115), y: 2, x2: 100, y2: 56},
                                    {x: w - setN(105), y: 12, x2: 80, y2: 36},
                                    this.analysis3, {x: w - setN(269), y: 60, x2: setN(164), y2: 50},
                                    this.stepList[3], {x: w - setN(500), y: 60}
                                )
                            };
                            break;
                        /* 处置治疗 */
                        case 'resultTreat':
                            //处置治疗 第一步
                            pageCanvass(
                                {x: setN(13), y: 130, x2: this.rightColW(w) - 20, y2: 54},
                                {x: setN(23), y: 140, x2: this.rightColW(w) - 40, y2: 34},
                                this.Interrogation1, {x: this.rightColW(w) * .39, y: 190, x2: 102, y2: 109},
                                this.stepList[1], {x: this.rightColW(w) * .39 + 110, y: 300}
                            );
                            //处置治疗 第二步
                            // if(w<1038){
                            //    this.stepList[3] = this.stepList[3].replace('三', '二')
                            // }else{
                            let w1 = w > 1820 ? 98 : w < 1385 ? -98 : 0;
                            let resultTreatw = w < 1368 ? setN(7) : setN(10);
                            let resultTreatw2 = w < 1368 ? setN(4) : setN(0);
                            pageCanvass(
                                {x: this.obtainBtnX3(w) - resultTreatw, y: 290, x2: 220, y2: 55},
                                {x: this.obtainBtnX3(w) + resultTreatw2, y: 298, x2: 200, y2: 35},
                                this.therapy2, {x: this.obtainBtnX3(w) + setN(220), y: 220, x2: setN(102), y2: 94},
                                this.stepList[2], {x: this.obtainBtnX3(w) + setN(130), y: 215}
                            );
                            // }

                            //处置治疗 第三步
                            pageCanvass(
                                {x: w - setN(115), y: 2, x2: 100, y2: 56},
                                {x: w - setN(105), y: 12, x2: 80, y2: 36},
                                this.supplementaryExam3, {x: w - setN(217), y: 30, x2: setN(102), y2: 94},
                                this.stepList[3], {x: w - setN(380), y: 174}
                            );
                            break;
                    }
                }
            },
            closeShow(){
                // console.log(1);
                // this.show = ''
                this.$emit('close-guide')
            }
        }
    }
</script>
<style lang="less" scoped>
    .size {
        width: 100%;
        height: 100%;
    }

    .page-slot {
        .size
    }

    .guide-page-canvas {
        // position: relative;
        // top: -0.4rem
    }

    .page-main {
        position: relative;
        .size;

        .guide-page-bg {
            .size;
            z-index: 6666;
            position: absolute;
            top: 0rem;

            .guide-page-practice {
                .size;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-direction: column;
                background-image: url('../../../static/guided/bg.png');
                background-size: 100% 100%;
                background-repeat: no-repeat;

                .guide-details-img {
                    width: 150px;
                    height: 150px;
                    border-radius: 50%;
                    margin-bottom: 40px;
                }

                .guide-details2 {
                    font-family: PingFangSC-Regular;
                    font-size: 16px !important;
                    color: #FFFFFF;
                    letter-spacing: 0;
                    text-align: center;
                    line-height: 26px;
                    margin-top: 30px;
                }

                .guide-details {
                    // font-family: xiaokaolati;
                    font-family: PingFangSC-Medium;
                    font-size: 22px;
                    color: #FFFFFF;
                    letter-spacing: 0;
                    text-align: justify;
                }

                .guide-details-btn1 {
                    width: 150px;
                    height: 38px;
                    border: 1px solid #4098FF;
                    border-radius: 2px;
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    color: #FFFFFF;
                    letter-spacing: 1px;
                    text-align: center;
                    line-height: 38px;
                    cursor: pointer;
                    margin-left: 15px;
                    background: #4098FF;
                }
            }
        }
    }
    .guide-bottom{
        display: flex;
        align-items: center;
        margin-top: 80px;
        .guide-details-btn{
            width: 150px;
            height: 38px;
            border: 1px solid #FFFFFF;
            border-radius: 2px;
            font-family: PingFangSC-Regular;
            font-size: 16px;
            color: #FFFFFF;
            letter-spacing: 1px;
            text-align: center;
            line-height: 38px;
            cursor: pointer;
            margin-right: 15px;
        }
    }
    .guide-time{
        background-image: url('../../../static/guided/bg/guide-time.png');
        background-size: 100% 100%;
        background-repeat: no-repeat;
        width: 300px;
        height: 35px;
        display: flex;
        align-items: center;
        margin-top: 20px;
        margin-bottom: 20px;
        span{
            font-family: PingFangSC-Medium;
            font-size: 18px;
            color: #FFC200;
            letter-spacing: 2px;
            text-align: justify;
        }
        p{
            font-family: PingFangSC-Medium;
            font-size: 18px;
            color: #FFC200;
            letter-spacing: 2px;
            text-align: justify;
        }
    }
</style>

