<template>
  <div class="checked-items-no-Examination">
  <div class="checked-items" v-if="!examinationResult">
   <div class="checked-items-title">
        <span class="checked-items-text">{{cases}}</span>
    <div class="checked-items-btn">
        <Button class="checked-items-btn-check" @click="checked" type='primary'>检查</Button>
    </div>
   </div>
   <Divider class="yuan-divider" />
   <div v-if="noCheckedItems" class="no-checked-items-content">
       <div class="no-checked-items" >
          <img  class="checked-items-img" :src="medical">
          <p class="no-checked-items-text">暂无检查项</p>
       </div>
   </div>
   <div v-if="!noCheckedItems" class="checked-items-content">
        <!-- 未检查 -->
        <div v-if="noCheckList&&noCheckList.length>0" class="checked-items-main" >
         <div v-for="(item,index) in noCheckList" :key="index" class="checked-items-content-item">
         <span>{{item.name}}</span>
         <div class="basis-moal-Checkbox-icon-right">
         <span class="checked-items-span">未检查</span>
         <span class="checked-items-content-price">{{item.cost}}元</span>
         <img @click="deleteList(index,item)" class="checked-items-content-img" :src="deleteImg" /> 
         </div>
         </div>
       </div>
       <div v-if="noCheckList&&noCheckList.length>0">
        <Divider class="yuan-divider" />
        <div  class="checked-items-total">合计费用：{{aggregateCost}}元</div>
        <Divider class="yuan-divider" />
        </div>
        <!-- 已检查 -->
        <div v-if="checkList&&checkList.length>0" class="checked-items-main" >
         <div v-for="(item,index) in checkList" :key="index" class="checked-items-content-item">
         <span>{{item.name}}</span>
         <div class="basis-moal-Checkbox-icon-right">
         <span class="checked-items-span">已检查</span>
         <span @click="result(item)" class="checked-items-content-text">查看结果</span>
         </div>
         </div>
       </div>
   </div>
  </div>
  <!-- 查看结果 -->
  <ExaminationResult v-if="examinationResult"  class="examination-result"  :examination="examinationRes" @close="closeExam" />
  </div>
</template>
<script>
import './index.css'
import medical from '_static/Icon/medical-care05.png'
import '../../Interrogation/QuasiDiagnosis/AddBasis/index.css'
import types from '@/types'
import deleteImg from '_static/Icon/delete13.png'
import {getData} from '@/api/data'
import {postData} from '@/api/postData'
import ExaminationResult from './ExaminationResult/index.vue'
export default {
  components:{ ExaminationResult },
  props:{
      noCheckData:{...types.PropsArray()},
      noChecked:{...types.PropsBoolean()},
      checkData:{...types.PropsArray()},
  },
  data () {
    return {
      aggregateCost:0,
      examinationResult:false,
      deleteImg,
      cases: '已选检查项',
      noCheckedItems:false,
      medical,
      checkList:[],
      noCheckList:[],
      examinationRes:{title:'检查结果：胸部平片（X射线）'}
    }
  },
  watch:{
      noChecked(_news){
        this.noCheckedItems = false
      },
      noCheckData(_new){
          this.aggregateCost = 0;
          this.noCheckList = _new
          if(_new&&_new.length>0){
              _new.forEach(it => { this.aggregateCost += it.cost });
          }
      }
  },
  beforeDestroy(){
    this.getCheckData = null;
    this.noCheckList = null;
    this.checkList = null;
    this.checked = null;
    this.addAssistantBasis = null;
  },
  methods: {
    // 添加辅助依据
    addAssistantBasis(d1){
      postData('train/addAssistantBasis',d1).then((res) => {
        if(res.res_code === 1){
           this.noCheckList = [];
           this.checkList = [...this.checkList,...res.data];
           this.$Message.success('检查成功');
           localStorage.setItem('getCheckList',JSON.stringify(this.checkList))
        }else this.checkList = []
      })
    },
    closeExam(val){
        this.examinationResult = val
    },
    result(val){
        this.examinationResult = true
        // console.log(val,9999);
        this.examinationRes = val
    },
    deleteList(i,it){
      this.aggregateCost -= it.cost
      this.noCheckList.splice(i,1)
    },
    // 检查未检查项
    checked(){
        if(this.noCheckList&&this.noCheckList.length>0){
            this.$emit('check-list',this.noCheckList)
            let arr = []
            this.noCheckList.forEach((it) => { arr.push(it.id) })
            if(arr&&arr.length) this.addAssistantBasis({item_ids_str:arr.join(',')})
        }else  this.$Message.warning('请选择辅助检查项')
    },
    // 查询辅助检查结果
    getCheckData(){
        getData('train/getAssists').then((res) => {
            if(res.data&&res.data.length>0){
                this.checkList = res.data
                this.noCheckedItems = false
            }else this.noCheckedItems = true
            if(res.data) localStorage.setItem('getCheckList',JSON.stringify(res.data))
        })
    }
  },
  mounted () {  
      this.getCheckData()
      this.noCheckList = this.noCheckData;
      this.noCheckedItems = this.noChecked
  },
  updated(){
      this.checkList = this.checkList
  }
}
</script>
