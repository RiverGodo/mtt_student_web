<template>
  <div class="mind-mapping">
    <div class="mind-content" v-for="(it,index) in mindMappingData" :key="index">
      <div v-if="it.level == 1" :style="it.styl">
          <Button  class="mind-btn" :style="it.styl" :class="'btn' + it.show_type">{{it.name}}</Button>
          <div class="line1"></div>
          <div v-if="it.direction" class="mind-content-left" :style="it.stylLeft ? it.stylLeft : ''">
            <div class="line-left"></div>
            <div class="main-question" v-if="it.question_list">
              <div class="main-question-item" v-for="(t,index) in it.question_list" :key="index">{{ t.question}}</div>
            </div>
          </div>
      </div>
      <div v-if="it.level == 2">
        <!-- 分 -->
        <div v-if="it.is_branch"> 
            <div class="mind-content-2" v-if="it.main_list" :style="it.stylMain">
              <div class="line-level-2" :style="it.levelLineStyl"></div>
              <div class="mind-main-2">

                <div v-for="(m,index) in it.main_list" :key="index" class="mind-main-item-2" :style="m.mindItemStyl">
                 <div class="mind-item" v-for="(h,index) in m" :key="index">
                    <div class="longitudinal-line-2"></div>
                    <div class="mind-item-btn">
                      <Button  class="mind-btn" :style="h.btn" :class="'btn' + h.show_type">{{h.name}}</Button>
                    </div>
                    <div v-if="h.direction" class="mind-main-direction-left" :style="h.size">
                      <div class="direction-left-level-line"></div>
                      <div class="main-question" v-if="h.question_list">
                       <div class="main-question-item" v-for="(hc,index) in h.question_list" :key="index">{{ hc.question}}</div>
                      </div>
                    </div>
                 </div>
                </div>

              </div>
            </div>
        </div>
        <!-- 合 -->
        <!-- <div v-else>
             <div class="mind-content-2" v-if="it.list">
              <div class="mind-main" v-for="(m,index) in it.list" :key="index">
                  <Button class="mind-btn-branch" :class="'btn' + m.show_type">{{m.name}}</Button>
                  <div class="line1"></div>
              </div>
            </div>
        </div> -->
      </div>
    </div>
  </div>
</template>
<script>
import MIND_MAPPING from './const'
export default {
  data () {
    return {
      mindMappingData: MIND_MAPPING,
      styl:'width: 2rem'
    }
  },
  methods: {
    // setMainListWid(d){
    //   if(d.length>0){
    //     let len = 0,l = 0;
    //     d.forEach(t => {
    //       let l1 = this.setQuestionWid(t,'name'),l2 = 0;
    //       if(t.question_list){
    //         l2 = this.setQuestionWid(t.question_list,'question')*14 + 7
    //       }
    //       l = l1 + l2;
    //       len += l;
    //     })
    //     return len*16 + 60 + d.length*60
    //   }
    // },
    isEven(i){
      return (i%2 ==0) ? true: false
    },
    setQuestionWid(d,question){
      let len = 0
      if(d.length>0){
        let l = d[0][question].length
        d.forEach(t => {
         len = l > t[question].length ? l : t[question].length
        });
      }
      return len
    },
    setWid(){
      this.mindMappingData.map((it) => {
        if(it.name) it.styl = `width: ${it.name.length*16 + 30}px`
        if(it.question_list)  it.stylLeft = `width: ${this.setQuestionWid(it.question_list,'question')*14 + 100}px`
        if(it.main_list&&it.main_list.length>0) {
          let [len, d1, d2, line,lineLen, d3, num] = [0, 0, 0, 0, 0, 0, 0];
          it.main_list.map((m) => {
            d1 = this.setQuestionWid(m,'name');
            if(m.length>0){
              m.map((h) => {
               d3 = h.name.length;
               if(h.question_list)  d2 = this.setQuestionWid(h.question_list,'question');
                h.btn = `width: ${d3*14+30}px`;
                num = (d1 + d2)*16 + 60;
                h.size = `left: ${num/2 + d3*7+15}px`
              })
            }
            m.mindItemStyl = `width: ${(d1 + d2)*16 + 60}px!important`
            m.line = num
            line += num
            let d = d1 + d2;
            len += d;
          })
          let dm = it.main_list
          lineLen = line - (dm[0].line/2 - dm[dm.length-1].line/2 - 60)
          let l = len*16 + 60 + it.main_list.length*60;
          it.stylMain = `width: ${l}px`
          it.levelLineStyl = `width: ${lineLen}px`
        }
      })
      console.log(this.mindMappingData)
    }
  },
  mounted () {
      this.setWid()
      this.$forceUpdate()
  }
}
</script>
<style scoped lang="less">
@import './index.less';
</style>