<template>
    <Modal id="v-quasi-modal" class="quasi-modal" :styles="{'top':'9.8%'}" v-model="quasiModalShow" width="700"
           @on-cancel="close">
           
        <h2 class="quasi-modal-title quasi-modal-title-Margin">添加拟诊</h2>
        <search-inquiring id="vSearchInquirings" class='searchInquirings' :showInput="false" :inputs="searchInput" :list="markList"
                          :placeholders="quasiPlaceholder" @search="searchDiagnosis"/>
        <!-- 搜索内容的提示框 -->
        <!-- <div v-if="searchDiagnosisShow" class="search-diagnosis" >
            <div v-if="searchDiagnosisList.length == 0" style="height:100%;line-height:260px;text-align:center">
                未找到相关病种，请再认真思考一下
            </div>
            <div class="search-diagnosis-item" v-for="(it,index) in searchDiagnosisList" @click="selectSearchDiagnosisList(it)" :key="index" style="position: relative">
                <Tooltip :content="it.name" placement="top" :delay="1000"  max-width="200" :disabled="it.name.length < 15" :transfer="true">
                    <div class="search-diagnosis-item-content">{{it.name}}</div>
                </Tooltip>
            </div>
            <div v-if="searchDiagnosisList.length > 7" class="search-diagnosis-loading">{{list_count == searchDiagnosisList.length ? '已经到底' : '加载中'}}</div>
        </div>   -->
        <!-- <div v-if="!addBtn" class="diagnosis-content-1">
            <img class="diagnosis-img" :src="medical">
            <div v-if="searchDiagnosisList.length == 0" class="diagnosis-text">请在搜索框搜索病种</div>
            <div v-else class="diagnosis-text">暂无诊断</div>
            
        </div> -->
        <div v-if="addBtn" class="main-diagnosis" ref="search_box">
            <div class="main-diagnosis-item" v-for="(it,index) in mainDiagnosisList" :key="index">
                <div class="main-diagnosis-item-left">
                    <div :class="it.type?`main-diagnosis-item-t${it.type}`:'main-diagnosis-item-t0'"
                         class="main-diagnosis-item-c1"></div>
                    <span class="main-diagnosis-item-title"> {{it.name}}</span>
                </div>
                <div class="main-diagnosis-item-right">
                    <div :style="diagnosisBg(it.type,1)" @click="setBackground(index,1)" class="main-diagnosis-item-c1 main-diagnosis-item-bc1">
                        主
                    </div>
                    <div :style="diagnosisBg(it.type,2)" @click="setBackground(index,2)" class="main-diagnosis-item-c2 main-diagnosis-item-bc2">
                        次
                    </div>
                    <div :style="diagnosisBg(it.type,3)" @click="setBackground(index,3)" class="main-diagnosis-item-c3 main-diagnosis-item-bc3">
                        鉴
                    </div>
                    <!-- <img @click="deleteList(index,it)" class="main-diagnosis-item-img" :src="deleteImg"/> -->
                </div>
            </div>
        </div>
        <div slot="footer">
            <Button class="quasi-add-btn" v-if="addBtn" @click="add" type="primary" size="large">保存</Button>
        </div>
    </Modal>
</template>
<style scoped lang="less">
    @import "./index.css";
</style>

<script>
    import medical from '_static/Icon/medical-care05.png'
    import types from '@/types'
    import SearchInquiring from '_c/SearchInquiring/index.vue'
    import {getData} from '@/api/data'
    import {postData} from '@/api/postData'
    import deleteImg from '_static/Icon/delete13.png'
    import $UpDatedResultInspect from '@/NewVue'

    export default {
        components: {SearchInquiring},
        props: {
            quasisShow: {
                ...types.PropsBoolean()
            },
            diagnosisLists: {
                ...types.PropsArray()
            }
        },
        data() {
            return {
                modelTop: {'top': '9.8%'},
                quasiPlaceholder: '请输入拟诊关键词',
                addBtn: false,
                diagnosisListKey: ['background', 'text'],
                diagnosisListVal: [['#A876F9', '主要诊断'], ['#FFA003', '次要诊断'], ['#0AC7E6', '鉴别诊断']],
                markList:[],
                diagnosisList: [],
                medical: medical,
                searchDiagnosisShow: false,
                searchInput: '',
                searchDiagnosisList: [],
                mainDiagnosisList: [],
                deleteImg: deleteImg,
                noDiagnosisShow: true,
                quasiModalShow: false,
                addT: 0,
                timeout: null,
                list_count: 0,
                page_size: 1000,
                page_num: 1,
                keyword: '',
            }
        },
        watch: {
            quasisShow(_new) {
                this.quasiModalShow = _new
                // if(this.quasiModalShow && this.mainDiagnosisList.length == 0){
                    this.getSearch()
                // }
                this.searchInput = ''
            },
            diagnosisLists(_new) {
                console.log(_new,"diagnosisLists")
                this.diagnosisLists = _new
                // console.log(_new,333)
                // console.log(this.mainDiagnosisList,999)
                // if (_new) {
                //     let newMap = new Map()
                //     _new.forEach(item => {
                //         newMap.set(item.id,item)
                //     })
                    
                //     this.mainDiagnosisList.forEach(item=>{
                //         console.log(item.id)
                //         if(newMap.has(item.id)){
                            
                //             item = Object.assign(item,newMap.get(item.id))
                //         }
                //     })
                    
                // }
            },
            // mainDiagnosisList(_new) {
                // if (_new && _new.length > 0) {
                    // this.mainDiagnosisList = _new
                    // console.log(_new)
                    // if (this.diagnosisLists) {
                    //     let newMap = new Map()
                    //     this.diagnosisLists.forEach(item => {
                    //         newMap.set(item.case_type_id,item)
                    //     })
                    //     this.mainDiagnosisList.forEach(item=>{
                    //         if(newMap.has(item.id)){
                    //             let obj = JSON.parse(JSON.stringify(newMap.get(item.id)))
                    //             if(obj.id){
                    //                 delete obj.id
                    //             }
                    //             item = Object.assign(item,obj)
                    //         }
                    //     })
                    
                    // }
                    // this.addBtn = true
                // }
            // },
            searchDiagnosisShow(_new) {
                let quasiModal = document.querySelector('#v-quasi-modal')
                let doc = document.querySelector('#vSearchInquirings')
                if (_new) {
                    doc.onclick = (e) => {
                        if (e && e.stopPropagation) e.stopPropagation()
                        if (window.event) window.event.cancelBubble = true
                    }
                    quasiModal.onclick = () => {
                        this.searchDiagnosisShow = false
                    }
                    // this.$nextTick(() => {
                    //     this.$refs.search_box.addEventListener('scroll', this.listLoading, true)
                    // })
                } else {
                    doc.onclick = null;
                    quasiModal.onclick = null;
                }
            }
        },
        methods: {
            //设置主次鉴的颜色
            diagnosisBg(t, type) {
                let bg = ''
                if (type == 1) bg = t == 1 ? '#A876F9' : '#C8CCDD';
                if (type == 2) bg = t == 2 ? '#FFA003' : '#C8CCDD';
                if (type == 3) bg = t == 3 ? '#0AC7E6' : '#C8CCDD';
                return {'background': bg}
            },
            copy(a, b) {
                console.log(a, b)
                this.mainDiagnosisList = this.$config.copy(a, b)
            },
            //处理拟诊数据的type属性
            setBackground(i, type) {
                this.addT = 1;
                if (this.mainDiagnosisList[i].type) {
                    if (this.mainDiagnosisList[i].type == type) delete this.mainDiagnosisList[i].type//this.mainDiagnosisList[i].type = 0
                    else this.mainDiagnosisList[i].type = type
                } else this.mainDiagnosisList[i].type = type
                this.$forceUpdate()
            },
            deleteList(i, it) {
                this.mainDiagnosisList.splice(i, 1)
                // if(this.mainDiagnosisList.length == 0 && this.diagnosisLists.length == 0) this.addBtn = false
            },
            close() {
                this.quasiModalShow = false
                this.$emit('close-diagnosis', false)
            },
            //添加诊断
            addDiagnosis(data) {
                postData('train/doQuasiDiagnosis', data).then((res) => {
                    if (res) {
                        // this.addBtn = false
                        this.noDiagnosisShow = false
                        this.searchInput = ''
                        this.close()
                        this.$emit('add-diagnosis', this.mainDiagnosisList)
                        this.$Message.success(res.msg);
                        if (this.$config.routePath(this.$route) == 'resultInspect') $UpDatedResultInspect.$emit('update-result-inspect')
                    }
                })
            },
            // 处理添加诊断
            add() {
                let error = '', main = 0
                this.mainDiagnosisList.forEach((it, i) => {
                    if (it.type === 0) error = '请选择诊断'
                    if (it.type === 1) main += 1
                })
                if(main > 1) error='只能添加一个主要诊断'
                if (!this.addT) error = '请选择诊断'
                if (!error && this.addT) {
                    let arr = JSON.parse(JSON.stringify(this.mainDiagnosisList));
                    arr = arr.filter(item => item.type)
                    arr.map((it) => {
                        it.basis = JSON.stringify(it.basis)
                        it.case_type_id = it.id
                        it.case_diagnosis_name = it.name
                    })
                    this.addDiagnosis({diagnosis_array: JSON.stringify(arr)})
                } else this.$Message.warning(error);
            },
            // 处理选中的诊断
            // selectSearchDiagnosisList(val) {
            //     this.searchInput = ''
            //     if (val) {
            //         this.searchDiagnosisShow = false
            //         this.addBtn = true
            //         let d = this.$config.copy(val, {})
            //         delete d.id;
            //         d.type = 0;
            //         d.case_type_id = val.id
            //         d.case_diagnosis_name = val.name
            //         this.mainDiagnosisList.forEach((it) => {
            //             if (it.case_diagnosis_name === val.name) d = ''
            //         })
            //         if (d) this.mainDiagnosisList = [...this.mainDiagnosisList, d]
            //         else this.$Message.warning('拟诊重复');
            //     }
            // },
            // 根据关键词查询诊断
            getSearch() {
                let data = {
                    keyword: this.keyword,
                    page_size: this.page_size,
                    page_num: this.page_num
                }
                getData('train/getIquiryByKeyword', data).then((res) => {
                    if (res) {
                        this.searchDiagnosisShow = true
                        this.page_num == 1 ? this.searchDiagnosisList = res.data.list : this.searchDiagnosisList = [...this.searchDiagnosisList, ...res.data.list]
                        this.mainDiagnosisList = this.searchDiagnosisList
                        this.list_count = res.data.count
                        
                        let newMap = new Map()
                        this.diagnosisLists.forEach(item => {
                            newMap.set(item.case_type_id,item)
                        })
                        console.log(this.diagnosisLists)
                        console.log(this.mainDiagnosisList)
                        this.mainDiagnosisList.forEach(item=>{
                            if(newMap.has(item.id)){
                                let obj = JSON.parse(JSON.stringify(newMap.get(item.id)))
                                if(obj.id){
                                    delete obj.id
                                }
                                item = Object.assign(item,obj)
                            }
                        })
                        this.addBtn = true
                        console.log(this.mainDiagnosisList)
                    }
                })
            },
            //搜索拟诊 (前端筛选)
            searchDiagnosis(val) {
                console.log(val)
                if(val){
                    // this.mainDiagnosisList.
                }else{

                }
                // if (val) {
                    // this.page_num = 1
                    // this.searchInput = val
                    // this.keyword = val
                    // clearTimeout(this.timeout)
                    // this.timeout = setTimeout(this.getSearch(), 500)
                    // this.searchDiagnosisShow = true
                // }
            },
            listLoading() {
                if(this.$refs.search_box.scrollTop == this.$refs.search_box.scrollHeight - this.$refs.search_box.clientHeight) {
                    this.page_num += 1
                    this.getSearch()
                }
            },
            // opinionLocal(val) {
            //     this.$nextTick(() => {
            //         let num = (this.$refs.search_box.scrollHeight - this.$refs.search_box.clientHeight)/(this.page_num * 10)
            //         if(num*(val-2) < this.$refs.search_box.scrollTop) return 'bottom'
            //         else return 'top'
            //     })
            // }
        },
        mounted() {
            // if (this.diagnosisLists) {
                // this.mainDiagnosisList = this.diagnosisLists
                // console.log(this.diagnosisLists,1111)
                // this.addBtn = this.diagnosisLists && this.diagnosisLists.length > 0
            // }
            this.quasiModalShow = this.quasisShow
            // this.diagnosisList = 
            this.markList = this.$config.generateJSON(this.diagnosisListKey, this.diagnosisListVal)
            // console.log(,"标记")
        },
    }
</script>
