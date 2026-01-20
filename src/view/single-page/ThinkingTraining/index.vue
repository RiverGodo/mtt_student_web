<template>
    <GuidePage :show="guidePage" @close-guide="closeGuide" @to-enter="toEnter" :guideDetails="guidePageDetails"
               :style="thinkingStyl" class="thinking-training" ref="thinkingTraining">
        <!-- 布局组件 -->
        <think-row :type="thinkRowType">
            <!-- 左侧 症状难易度 -->
            <thinkimg-left slot="left" @category-screening="categoryRes" @case-screening="caseScreeningRes"
                           :case-data="CaseDifficultyData" :category-data="category"></thinkimg-left>
            <!-- 症状列表 -->
            <thinkimg-main slot="main" @thinking-img="thinkingImg" :res-category="screeningResCategory"
                           :res-case="screeningResCase"/>
        </think-row>
    </GuidePage>
</template>
<script>
    import ThinkRow from '_c/ThinkingRow/index.vue'
    import ThinkimgLeft from './ThinkingLeft/index.vue'
    import ThinkimgMain from './ThinkimgMain/index.vue'
    import ConsultationCase from './ConsultationCase/index.vue'
    import './index.css'
    import GuidePage from '_c/GuidePage/index'
    import guidePageMinx from '_mixins/guidePage'
    // import {getData} from "../../../api/data";
    import {postData} from "../../../api/postData";

    export default {
        mixins: [guidePageMinx],
        components: {ThinkimgLeft, ThinkimgMain, ThinkRow, ConsultationCase, GuidePage},
        data() {
            return {
                thinkRowType: 'name1',
                CaseDifficultyData: {
                    title: '症状难易度',
                    list: [
                        {case: 0, name: '不限', checked: true},
                        {case: 1, name: '简单', checked: false},
                        {case: 2, name: '适中', checked: false},
                        {case: 3, name: '困难', checked: false}
                    ]
                },
                category: [{
                    patient_division:"不限"
                }],
                screeningResCase: {case: '', name: '', checked: true},
                screeningResCategory: '',
                thinkingStyl: {},
                url: ''
            }
        },
        beforeDestroy() {
            this.$refs.thinkingTraining = null;
        },
        methods: {
            tabPanes(name) {
                this.thinkRowType = name
            },
            categoryRes(data) {
                this.screeningResCategory = data
            },
            caseScreeningRes(data) {
                this.screeningResCase = data
            },
            toEnter(it) {
                let data = {
                    node_time: String(parseInt(new Date().getTime())),
                    node_state: 1,
                    accumulated_time: 0,
                    type:parseInt(localStorage.getItem('DOTYPE'))
                }
                postData('/v1/exercise/setNode', data).then(res => {
                    if(res.res_code == 1) {
                        this.$router.replace({path: `/exercise/${it.id}/${this.url}`});
                        // localStorage.setItem("USETIMES", new Date().getTime())
                        this.guidePage = false
                    }
                })
            },
            thinkingImg(it, _u) {
                // 练习引导页
                this.guidePage = true
                this.guidePageDetails = it
                this.url = _u
            }
        },
        mounted() {
            postData('/v1/exercise/getDeptList').then((res) => {
               res.data.forEach(element => {
                   this.category.push({
                       patient_division:element
                   })
               });
            //    this.category = this.category.concat(res.data)
            })
        }
    }
</script>
<style scoped>
    /deep/ .ivu-tabs-content {
        height: calc(100% - 2.8rem);
        min-height: 13.62rem;
    }
</style>


