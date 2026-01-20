<template>
    <div :style="checkResultsHeight" class="assistInspect">
      <!-- 检查项弹框-->
      <inspect :no-check-data="noCheckList" :check-item="checkItem" :inspect-data="inspectList" :show="modal"  @add-inspect="addChecked" @close="closeModal" />
      <think-row type='3' :arrow=false>
        <!--左侧 辅助检查项 -->
       <type-inquiry slot="left" @type-problem="problemVal" type-url='train/getAssistantCategory' :attributes='attributesAll'  title="辅助检查项" :is-two-tree="true"/>
       <!-- 已选检查项 -->
       <div class="assist-inspect-main" slot="main">
          <checked-items :no-check-data="noCheckList" :check-data="checkList" :no-checked="checkedItemsShow" @check-list="checkLists"  class="assist-checked" />
       </div>
       <!--右侧 拟诊、操作记录 -->
       <quasi-diagnosis type-diagnosis='辅助检查' class="quasi-diagnosis" slot="right" />
       </think-row>
    </div>
</template>
<script>
  import './index.css'
  import ThinkRow from '_c/ThinkingRow/index.vue'
  import TypeInquiry from '_c/TypeInquiry/index.vue'
  import quasiDiagnosis from '../Interrogation/QuasiDiagnosis/index'
  import CheckedItems from './CheckedItems/index.vue'
  import { getData } from '@/api/data'
  import Inspect from './Inspect/index.vue'
  import { mapState } from 'vuex'
  export default {
    components:{ ThinkRow, TypeInquiry, quasiDiagnosis, CheckedItems, Inspect },
    data(){
      return{
        attributesAll: {title:'name',query:'id',child:'name'},
        modal: false,
        checkedItemsShow: true,
        noCheckList: [],
        inspectList: [],
        checkList: [],
        checkItem: {},
        styles: {},
        list: [],
        checkResultsHeight:{}
      }
    },
    computed: {
      ...mapState(['SECREEN_WIDTH','SECREEN_HEIGTH'])
    },
    watch: {
      SECREEN_WIDTH(_new){
      //  this.setW(_new)
       this.getAddBasis(_new)
      },
      SECREEN_HEIGTH(_new){
       this.setCheckResultsHeight()
      }
    },
    beforeDestroy(){
      this.problemVal = null;
    },
    methods:{
      checkLists(val){
        this.noCheckList = [];
        this.checkList = [...this.checkList,...val]
      },
      closeModal(val){
          this.modal = val
      },
      addChecked(val){
          if(val){
              this.checkedItemsShow = false
              this.noCheckList = [...this.noCheckList,...val]
          }
      },
      // 查询辅助检查选项
      problemVal(val){
        console.log(val,'vvv');
        if(val){
          getData('train/getAssistantItems',{category_id:val.id}).then((res) => {
            if(res.data&&res.data.length>0){
                this.modal = true
                this.checkItem = val
                this.inspectList = res.data
            }else this.$Message.warning('无辅助检查选项');
          })
        }
      },
      setW(wid){
        // this.styles = {'width':`${wid}px`}
      },
      getAddBasis(wid) {
                let w = wid || this.SECREEN_WIDTH;
                if (w) {
                    let d = w * .21 > 300 ? 300 : w * .21
                    if (d) {
                        this.bodyLeft = {'width': `${d}px`}
                        this.bodyMain = {'width': `${w - d * 2}px`, 'height': `${this.SECREEN_HEIGTH - 80}px`}
                    }
                }
            },
            setCheckResultsHeight() {
                this.checkResultsHeight = {'height': `${this.SECREEN_HEIGTH - 80}px`}
            }
    },
    mounted(){
      this.setCheckResultsHeight()
      this.getAddBasis()
    //  if(this.SECREEN_WIDTH) this.setW(this.SECREEN_WIDTH)
    //  if(this.SECREEN_HEIGTH) this.$config.setHeight(this.SECREEN_HEIGTH, '.assistInspect')
    }
  }
</script>
    