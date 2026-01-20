<template>
    <div class="typeInquiry-main" v-if="attributes">
        <h3 v-if="title" class="typeInquiry-h3">{{title}}</h3>
        <Collapse v-if="titleList&&titleList.length>0&&!isTwoTree" v-model='collapse' :accordion="true" @on-change="collapseCh" class="type-inquiry-collapse type-inquiry-collapse-left" simple>
            <Panel v-for="(item,index) in titleList" :key="index"  @click.native="InquiryCl(item, index)"  :name="attributes.parents_id ? String(item.id + ',' + index) : index+'t'" class="type-inquiry-Panel" :hide-arrow="hideArrow(item)">
                <div class="item-head" :class="index===0?'head-bg':''">{{item[attributes.title]}}</div>
                <div v-if='item.list && item.list.length>0' v-for="it in item.list" :key="it.id" class="type-inquiry-content" slot="content">
                    <p :style="textRow" :class="it.checked?'type-inquiry-p-true':''" class="type-inquiry-p">
                        <Tooltip :max-width="maxWidth" class="type-inquiry-tooltip" theme='dark' :transfer="true" :content="it[attributes.child]" placement="right" :disabled="fontLength > it[attributes.child].length">
                            <span @click="it.click_state ? '' : typeInquiryCl(it,index)" :style="inquiryText" :class="it.click_state?'type-inquiry-text-click':'type-inquiry-text-unclick'" class="type-inquiry-text">
                                {{it[attributes.child]}}
                            </span>
                        </Tooltip>
                        <Icon :size="24" color="#5399f7" class="type-inquiry-icon" type="md-checkmark" v-if="it.checked" />
                    </p>
                </div>
            </Panel>
        </Collapse>
        <Collapse v-if="isThree" v-model="collapseFirst" class="type-inquiry-collapse type-color type-inquiry-collapse-left" @on-change="handleFirst" simple accordion>
            <Panel class="type-inquiry-Panel" v-for="(item, index) in firstList" :key="index" :name="String(item.id)" @click.native="InquiryCl(item, index)" :hide-arrow="hideArrow(item)">
                <div class="item-head" :class="index===0?'head-bg':''">{{item[attributes.title]}}</div>
                <div slot="content">
                    <Collapse simple accordion v-model="collapseSecond" @on-change="handleSecond" class="type-inquiry-collapse">
                        <Panel v-for="(item1, index1) in item.list" :key="index1" :name="String(item1.id)" class="type-inquiry-Panel">
                            <div class="item-head2"> {{item1.name}}</div>
                            <div slot="content" v-for="(item2, index2) in resultList" :key="index2">
                                <p class="type-inquiry-p type-inquiry-tooltip" :style="textRow" :class="handleCheckClas(item2)" style="padding-left: 0.4rem;" @click="getResult(item2, index2)">
                                    <Tooltip :max-width="maxWidth" theme='light' :transfer="true" :content="item2.name"><p :class="item2.select_state ? 'is-three-select' : 'is-three-type-inquiry'">{{item2.name}}</p> </Tooltip>
                                    <Icon :size="24" color="#5399f7" class="type-inquiry-icon" type="md-checkmark" v-if="item2.checked" />
                                </p>
                            </div>
                        </Panel>
                    </Collapse>
                </div>
            </Panel>
        </Collapse>
<!--        获取三级菜单列表树-->
        <Collapse v-if="isThreeTree" v-model="collapseFirst" class="type-inquiry-collapse type-color type-inquiry-collapse-left" simple accordion>
            <Panel class="type-inquiry-Panel" v-for="(item, index) in threeTree" :key="index" :name="String(item.id)" @click.native="InquiryCl(item, index)" :hide-arrow="hideArrow(item)">
                <div class="item-head" :class="index===0?'head-bg':''">{{item[attributes.title]}}</div>
                <div slot="content">
                    <Collapse simple accordion v-model="collapseSecond" class="type-inquiry-collapse" >
                        <Panel v-for="(item1, index1) in item.children" :key="index1" :name="String(item1.id)" :hide-arrow="true" class="type-inquiry-Panel">
                            <div class="item-head2" @click="getResult(item1, index1)">
                                <Tooltip :max-width="maxWidth" theme='light' :transfer="true" :content="item1.name"> {{item1.total_name}}</Tooltip>
                            </div>
                            <div slot="content" v-for="(item2, index2) in item1.children" :key="index2">
                                <p class="type-inquiry-p type-inquiry-tooltip" :style="textRow" :class="handleCheckClas(item2)" style="padding-left: 0.4rem;" @click="getResult(item2, index2)">
                                    <Tooltip :max-width="maxWidth" theme='light' :transfer="true" :content="item2.name"><p :class="item2.select_state ? 'is-three-select' : 'is-three-type-inquiry'">{{item2.name}}</p> </Tooltip>
                                    <Icon :size="24" color="#5399f7" class="type-inquiry-icon" type="md-checkmark" v-if="item2.checked" />
                                </p>
                            </div>
                        </Panel>
                    </Collapse>
                </div>
            </Panel>
        </Collapse>
<!--        获取两级菜单列表-->
        <Collapse v-if="isTwoTree" v-model='collapse' :accordion="true" class="type-inquiry-collapse type-inquiry-collapse-left" simple>
            <Panel v-for="(item,index) in twoTree" :key="index"  @click.native="InquiryCl(item, index)" :name="attributes.parents_id ? String(item.id + ',' + index) : index+'t'" class="type-inquiry-Panel" :hide-arrow="hideArrow(item)">
                <div class="item-head" :class="index===0?'head-bg':''">{{item[attributes.title]}}</div>
                <!-- <div v-if="item.children && item.children.length>0 && item.children[0].type == 'catelog'" v-for="it in item.children" :key="it.id" class="type-inquiry-content" slot="content">
                    <p :style="textRow" :class="it.checked?'type-inquiry-p-true':''" class="type-inquiry-p">
                        <Tooltip :max-width="maxWidth" class="type-inquiry-tooltip" theme='light' :transfer="true" :content="it[attributes.child]">
                            <span @click="typeInquiryCl(it,index)" :style="inquiryText" :class="it.click_state?'type-inquiry-text-click':'type-inquiry-text-unclick'" class="type-inquiry-text">
                                {{it[attributes.child]}}
                            </span>
                        </Tooltip>
                        <Icon :size="24" color="#5399f7" class="type-inquiry-icon" type="md-checkmark" v-if="it.checked" />
                    </p>
                </div> -->
            </Panel>
        </Collapse>
    </div>
    </div>
</template>
<script>
    import {getData} from '@/api/data'
    import {postData} from '@/api/postData'
    import types from '@/types'
    import $inquiries from '@/NewVue'
    import { mapState } from 'vuex'

    export default {
        props: {
            attributes: {...types.PropsObject()},
            title: {...types.PropsString()},
            typeUrl: {...types.PropsString()},
            unCheckList: {
                type: Array,
                default: () => {[]}
            },
            chanceModel: {
                type: Boolean,
                required: false
            },
            bodyInsDeleteID: types.PropsNumber(),
            editNurse: {...types.PropsBoolean()},
            isThree: {...types.PropsBoolean()},
            isThreeTree: {...types.PropsBoolean()},
            isTwoTree: {...types.PropsBoolean()},
            isTooltip: {...types.PropsBoolean()}
        },
        data() {
            return {
                collapse: '',
                collapseFirst: '',
                collapseSecond: '',
                titleList: [],
                firstList: [],
                list: [],
                inquiryText: {},
                textRow: {},
                maxWidth: 0,
                id: JSON.parse(localStorage.getItem('InterrogationName')).id,
                classification: [
                    {id: 2, name: '处置原则', checked: true, list: []},
                    {id: 1, name: '护理', checked: false, list: []},
                    {id: 6, name: '西药', checked: false, list: []},
                    {id: 9, name: '中药', checked: false, list: []},
                    {id: 12, name: '手术', checked: false, list: []},
                    {id: 13, name: '建议', checked: false, list: []},
                    {id: 13, name: '其他', checked: false, list: []}
                ],
                resultList: [],
                threeTree: [],
                twoTree: [],
                fontLength: 0
            }
        },
        computed: {
            ...mapState(['SECREEN_WIDTH', 'SECREEN_HEIGTH','TYPEINQUIRY_MAIN_WIDTH']),
            parentId(){
                if(this.attributes.parents_id) return this.attributes.parents_id
            },
            toolId(){
                if(this.attributes.tool_id) return this.attributes.tool_id
            },
        },
        watch: {
            editNurse(_new){
               if(_new) {
                   this.$nextTick(() => {
                    let doc = document.querySelector('.type-inquiry-collapse-left').childNodes
                    doc.forEach((t, k) => {
                        let d1 = t.firstChild.querySelector('.ivu-collapse-header .item-head')
                        if(d1.classList.contains('head-bg')) d1.classList.remove('head-bg')
                    })
                   })
               }
            },
            bodyInsDeleteID(_new){
                if(_new){
                    let list = this.resultList;
                    for (let it of list) {
                        if (it.id === _new){
                            it.select_state = 0
                        }
                    }
                }
            },
            TYPEINQUIRY_MAIN_WIDTH(_new){
                // console.log(_new, '12312312');
                if(document.querySelector('.type-inquiry-text')) this.fontLength = document.querySelector('.type-inquiry-text').clientWidth / 14
                this.maxWidth = _new *.8
            },
            SECREEN_WIDTH(_new) {
                this.setWidth(_new)
            },
            SECREEN_HEIGTH(_new) {
                this.$config.setHeight(_new, '.typeInquiry-main')
            },
            parentId(val) {
                getData('train/getPhyExamCategory', {parent_id:val}).then(res => {
                    this.titleList = res.data
                })
            },
            toolId(){
                if(this.collapse){
                    getData('train/getPhyExamRegion',{tool_id: this.attributes.tool_id, category_id: this.collapse[0].split(',')[0]}).then(res => {
                        let data = res.data
                        data.map((item, index) => {
                            item.checked = false
                        })
                        this.titleList.map((item, index) => {
                            this.titleList.splice(index, 1, {...item, 'list': data});
                        })
                    })
                }
            },
            chanceModel(){
                this.collapse = ''
            },
            // isThree() {
            //     getData('train/getPhyExamCategory').then(res => {
            //         this.firstList = res.data
            //     })
            // }
        },
        methods: {
            handleCheckClas(item2){
               return item2.select_state ? 'select-state' : item2.checked&&!item2.select_state ? 'type-inquiry-p-true' : ''
            },
            InquiryCl(it, i){
                console.log(it, i,"???")
                let doc = document.querySelector('.type-inquiry-collapse-left').childNodes
                doc.forEach((t, k) => {
                    let d1 = t.firstChild.querySelector('.ivu-collapse-header .item-head')
                    if(d1.classList.contains('head-bg')) d1.classList.remove('head-bg')
                    if(k===i) d1.classList.add('head-bg')
                })

                if(this.typeUrl === 'train/getAssistantCategory'){
                    // if(it.id !== 5)  
                    this.$emit('type-problem', this.$config.copy(it, {}))
                }
                // 重置处置治疗添加的参数
                this.$emit('reset-body-params', this.$config.copy(it, {}))
                // if(this.typeUrl === 'train/getTreatment'){
                //     this.$emit('get-medicine-list', this.$config.copy(it, {}))
                // }
            },
            
            hideArrow(it){
                 if(this.typeUrl === 'train/getAssistantCategory'){
                    //  if(it.id == 5) return false
                    //  else return true
                     return true
                 }
                 if (this.typeUrl == 'train/getTreatment') {
                    //  if(it.id == 6 || it.id == 9) return false
                    //  else 
                     return true
                 }
                 return false
            },
            //根据一级展开状态 获取二级数据
            collapseCh(val) {
                if (val[0] && this.attributes.parents_id){
                    getData('train/getPhyExamRegion',{tool_id: this.attributes.tool_id, category_id: val[0].split(',')[0]}).then(res => {
                        let data = res.data
                        data.map((item, index) => {
                            item.checked = false
                            item.name = item.tool_name + ' - ' + item.name
                        })
                        this.titleList.map((item, index) => {
                            this.titleList.splice(index, 1, {...item, 'list': data});
                        })
                    })
                }else{
                    if (val[0] && this.typeUrl) {
                        let attr = this.attributes;
                        let _d = this.title == '问诊类型' ? {case_id: this.id} : '';
                        let _v = val[0].replace(/[^0-9]/ig, '');
                        if (this.typeUrl === 'train/getTreatment') {
                            if(+_v&&_v!=1){
                                this.getType(this.titleList[_v], '', _v);
                            }else{
                                this.$emit('type-category', this.titleList[_v])
                            }
                            this.$emit('type-form', val)
                        }
                        else this.getdetails(_d, this.titleList[_v][attr.query]);
                    } else this.$emit('type-form', val)
                }
            },
            //获取二级数据
            handleFirst(val) {
                this.collapseSecond = ''
                if(val.length){
                    getData('train/getPhyExamCategory', {parent_id: Number(val)}).then(res => {
                        if(res.res_code == 1){
                            let data = res.data
                            this.$nextTick(() => {
                                this.firstList.map((item, index) => {
                                    this.firstList.splice(index, 1, {...item, 'list': data});
                                })
                            })
                        }
                    })
                }
            },
            handleSecond(val) {
                if(val.length) {
                    getData('train/getPhyExamRegion',{tool_id: this.attributes.tool_id, category_id: val[0].split(',')[0]}).then(res => {
                        let data = res.data
                        data.map((item, index) => {
                            item.checked = false
                            item.name = item.name
                            if(this.unCheckList&&this.unCheckList.length>0){
                                this.unCheckList.forEach(t => {
                                    if(item.id === t.id && item.name === t.name) item.select_state = 1
                                });
                            }
                        })
                        this.resultList = data
                    })
                }
            },
            getResult(item, i) {
                // item.checked = true
                if(this.attributes.isNecessary && this.attributes.isNecessary == true){
                    this.$Message.info('请进行解读')
                } else{
                    let list = this.resultList;
                    if(!item.select_state){
                        for (let it of list) {
                            if (it.checked) it.checked = false
                            if (it.id === item.id){
                                it.checked = true
                                it.select_state = 1
                                if(this.title === '问诊类型') it.click_state = 1
                            }
                        }
                        this.$emit('type-problem', this.$config.copy(item, {}))
                    }
                }
            },
            //check 控制选中状态
            typeInquiryCl(val, i) {
                if(this.attributes.isNecessary && this.attributes.isNecessary == true){
                    this.$Message.info('请进行解读')
                } else{
                    let list = this.isTwoTree ? this.twoTree[i].children : this.titleList[i].list;
                    for (let it of list) {
                        if (it.checked) it.checked = false
                        if (it.id === val.id){
                            it.checked = true
                            this.$forceUpdate()
                            if(this.title === '问诊类型') it.click_state = 1
                        }
                    }
                    this.$emit('type-problem', this.$config.copy(val, {}))
                }
            },
            getD(data,tit){
                let attr = this.attributes;
                getData(this.typeUrl, {...data, [attr.query]: tit}).then((res) => {
                    let re = res.data;
                    re.map((it) => {
                        it.checked = false
                    })
                    this.titleList.map((ix, k) => {
                        let d = k == 0 ? { checked: true} : { checked: false}
                        if (ix[[attr.query]] === tit) this.titleList.splice(k, 1, {...ix, 'list': re, ...d});
                    })
                })
            },
            // 获取左栏 二级数据
            getdetails(data, title) {
                if (this.titleList && this.titleList.length > 0) {
                    let attr = this.attributes;
                    let tit = title ? title : this.titleList[0][attr.query];
                    if (!title) this.collapse = '0t'
                    if(this.typeUrl === 'train/getAssistantCategory'){
                        if(tit == 5) this.getD(data,tit)
                    }else  this.getD(data,tit)
                }
            },
            //获取左栏 数据
            getType(data, title, n) {
                let d1 = {treatment_category_id: data.id}
                let d = this.typeUrl === 'train/getTreatment' ? d1 : data
                getData(this.typeUrl, d).then((res) => {
                    if (this.typeUrl !== 'train/getTreatment') {
                        this.titleList = res.data;
                        this.getdetails(data, title)
                    } else {
                        // 处理 处置治疗的 左栏 治疗项目
                        let name = this.titleList.name;
                        if (res) {
                            let d = res.data
                            if (d && d.length > 0) {
                                d.map((it) => {
                                    it.checked = false
                                })
                            }
                            // 隐藏二级菜单
                            // this.titleList[n].list = d
                            this.$emit('type-category', this.titleList[n])
                            this.collapse = n + 't'
                        }
                    }
                })
            },
            setWidth(bod) {
                let w = bod * .21 > 300 ? 300 : bod * .21
                this.textRow = w - 32
                this.maxWidth = (w - 40)
                this.inquiryText = {'width': `${w - 120}px`}
            },
            // 引入检查工具和检查部位数据
            getBodyData() {
                getData('train/getPhyExamCategory').then(res => {
                    if (res.res_code == 1) {
                        this.firstList = res.data
                        if(res.data.length>0) {
                           this.$nextTick(() => {
                                this.collapseFirst = res.data[0].id+''
                                this.handleFirst(res.data[0].id+'')
                           })
                        }
                    }
                })
            },
        },
        mounted() {
            if (this.SECREEN_WIDTH) this.setWidth(this.SECREEN_WIDTH)
            if (this.SECREEN_HEIGTH) {
                if(this.title) this.$config.setHeight(this.SECREEN_HEIGTH, '.typeInquiry-main')
            }
            let _d = this.title == '问诊类型' ? {case_id: this.id} : '';
            if (this.title == '问诊类型') $inquiries.$on('type-inquiry-inquiries', (() => {
                this.getType(_d, '');
            }))
            if (this.typeUrl == 'train/getTreatment') {
                this.titleList = this.classification;
                // this.getType(this.titleList[0], '', 0);
            }else if(this.typeUrl == 'train/getPhyExamRegion') {

            } else this.getType(_d, '');
            if(this.title == '') this.getBodyData()
            if(this.isThreeTree) getData('train/getPhysicalItem').then(res => {
                if(res.res_code == 1) {
                    let result = res.data
                    for (let index = 0; index < result.length; index++) {
                        const element = result[index];
                        if(element.children && element.children.length){
                            let deep_cp_el_children = JSON.parse(JSON.stringify(element.children))
                            element.children = []
                            for (let childIndex = 0; childIndex < deep_cp_el_children.length; childIndex++) {
                                if(deep_cp_el_children[childIndex].children && deep_cp_el_children[childIndex].children.length > 0){
                                    deep_cp_el_children[childIndex].children.forEach(item=>{
                                        let str = ''
                                        if(deep_cp_el_children[childIndex].name!='自定义'){
                                            str = '【'+deep_cp_el_children[childIndex].name + '】'
                                        }
                                        item.total_name =  str + item.name
                                    })
                                    element.children.push(...deep_cp_el_children[childIndex].children)
                                }
                            }
                        }
                        
                    }
                    console.log(res.data)
                    this.threeTree = res.data
                }
            })
            if(this.isTwoTree) postData('train/getAssistantItem').then(res => {
                if(res.res_code == 1) this.twoTree = res.data
            })
            if(this.isTooltip) setTimeout(() => {
                if(document.querySelector('.type-inquiry-text')) this.fontLength = document.querySelector('.type-inquiry-text').clientWidth / 14
            }, 1000)
        },
    }
</script>
<style scoped lang="less">
    @import './index.less';
    .type-color {
        /deep/ .ivu-collapse-item-active > .ivu-collapse-header{
          color: #4098ff;
        }
    }
    .select-state{
        color: #9397AD;
    }
    /deep/ .ivu-collapse-content-box{
        padding-bottom: 0 !important;
    }
    .item-head,.item-head2{
        height: 0.76rem;
        line-height: 0.76rem;
        padding-left: 0.6rem;
        
    }
    /deep/.item-head2 .ivu-tooltip-rel{
        overflow: hidden;
        text-overflow:ellipsis;
        white-space: nowrap;
    }
    .head-bg{
        background: #f0f1f6 !important;
        margin: 0 0.2rem;
        width: calc(100% - 0.4rem);
        border-radius: 0.4rem;
        padding-left: 0.4rem;
    }
    /deep/.ivu-collapse-header{
        padding-left: 0 !important;
    }
    /deep/ .ivu-tooltip{
        width: 100% !important
    }
</style>
