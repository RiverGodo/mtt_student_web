<template>
    <div class="timelines" ref="timeLines">
        <think-row :type='types'>
            <!--时间轴内容-->
            <div slot="main" class="timeline-main-content">
                <div class="timeline-main">
                    <div class="timeline-name">时间轴</div>
                    <Timeline v-if="isTime">
                        <TimelineItem v-for="(item, index) in timeList" :key="index" :ref="index">
                            <div class="timeline-time"
                                 :style="index==0?'height:1rem;margin-top:0rem;line-height:1rem':''">{{item.create_time}}
                            </div>
                            <!--时间轴组件-->
                            <TimeLines v-if="item" class="time-line-content-main" :keyx=index :content="item"/>
                        </TimelineItem>
                    </Timeline>
                </div>
            </div>
            <!--时间轴右侧侧边栏组件-->
            <quasi-diagnosis class="quasi-diagnosis" slot="right"/>
        </think-row>
    </div>
</template>
<script>
    import './index.css'
    import ThinkRow from '_c/ThinkingRow/index.vue'
    import quasiDiagnosis from '../Interrogation/QuasiDiagnosis/index'
    import icon from '_static/Icon/08-1.png'
    import {getData} from '@/api/data'
    import TimeLines from './TimeLine/demo.vue'
    import { mapState, mapActions } from 'vuex'
    import $UpDatedResultInspect from '@/NewVue'
    export default {
        components: {ThinkRow, quasiDiagnosis, TimeLines},
        name: "index",
        data() {
            return {
                types: 'mainRight',
                isTime: false,
                timeList: []
            }
        },
        created() {
            this.getDatas()
        },
        computed: {
            ...mapState(['SECREEN_WIDTH','SECREEN_HEIGTH'])
        },
        watch: {
            SECREEN_WIDTH(_new) {
                this.setW(_new,this.SECREEN_HEIGTH)
            },
            SECREEN_HEIGTH(_new){
                this.setW(this.SECREEN_WIDTH,_new)
            }
        },
        beforeDestroy(){
            this.getDatas = null;
            this.$refs.timeLines = null;
            this.timeList = null;
        },
        methods:{
            ...mapActions(['SET_AUDIO_DATA']),
            setW(wid,h){
                let doc1 = document.querySelector('.timelines');
                let doc2 = document.querySelector('.timeline-main');
                let doc = document.querySelector('.timeline-main-content');
                let w = wid*.21 > 300 ? wid - 300 : wid*.79
                if(doc&&doc1&&doc2){
                    doc1.style.width = `${wid}px`
                    doc2.style.width = `${w - 20}px`
                    doc1.style.height = `${h - 60}px`
                    // doc.style.height = `${h - 80}px`
                    doc.style.height = `100%`
                }
            },
            // 诊断分析，获取记录
            getDatas(){
                getData('train/getAnalysis2').then(res => {
                    this.isTime = true
                    this.timeList = res.data
                    this.timeList.map((it,i) => {
                        if (it.create_time) it.create_time = it.create_time.slice(11)
                        // if(it.content.includes('"operate":"删除')){
                        //   this.timeList.splice(i,1)
                        // it.content.id 删除添加关联
                        // }
                        if (it.content) it.content = JSON.parse(it.content)
                    })
                    let d = this.$config.setAudioList(this.$config.copy(this.timeList,[]), true)
                    let da = [...d, ...this.$store.state.AUDIO_LIST]
                    this.SET_AUDIO_DATA(da)
                })
            }
        },
        mounted() {
            if (this.SECREEN_WIDTH&&this.SECREEN_HEIGTH) this.setW(this.SECREEN_WIDTH,this.SECREEN_HEIGTH)
            $UpDatedResultInspect.$on('update-result-inspect',() => {
                this.$nextTick(() => {
                    this.isTime = false
                    this.setW&&this.setW(this.SECREEN_WIDTH,this.SECREEN_HEIGTH)
                    this.getDatas&&this.getDatas()
                })
            })
        }
    }
</script>

