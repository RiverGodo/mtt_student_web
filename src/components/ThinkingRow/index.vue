<template>
    <!-- 布局组件 -->
    <!-- 默认 slot - left main-->
    <!-- type == 3  slot - left main right  arrow==true 有展开收起按钮 反之则没有-->
    <!-- type == mainRight  slot - main right-->
    <div id ="thinking" class="thinking">
        <div v-if="type!='mainRight'" class="thinking-tabs-col5 styleLeftSlot" span="5">
            <div >
                <slot name="left"></slot>
            </div>
        </div>
        <div v-if="type==3" :style="styleMainMinHeight" class="thinking-tabs-col-2">
          <span v-if="arrow" @click="transitionLeft" class="transition-left">
            <Icon class="transition-left-icon" :type="arrowIcon"/>
          </span>
            <slot name="main"></slot>
        </div>
        <div v-else :style="styleMainMinHeight">
            <slot name="main"></slot>
        </div>
        <div v-if="type==3||type=='mainRight'" class="styleRightSlot" :style="styleRightSlot">
            <slot name="right"></slot>
        </div>
    </div>
</template>
<script>
  import './index.css'
  import types from '@/types'
  import {mapState} from 'vuex'

  export default {
    props: {
      type: {
        ...types.PropsString()
      },
      arrow: {
        ...types.PropsBoolean()
      }
    },
    data() {
      return {
        styleMinHeightLeft: {},
        styleMainMinHeight: {},
        styleLeftSlot: {},
        styleRightWidth: 0,
        styleRightSlot: {},
        styleWidthMain: 0,
        minHeght: {},
        arrowIcon: 'ios-arrow-back'
      }
    },
    computed: {
      ...mapState(['SECREEN_WIDTH', 'SECREEN_HEIGTH'])
    },
    watch: {
      type(newVal) {
        this.type = newVal
      },
      SECREEN_WIDTH(_new) {
        this.setWH(_new)
        this.setMinHei(this.SECREEN_HEIGTH)
      },
      SECREEN_HEIGTH(_new) {
        // this.minHeght = {'height': `${_new - 60}px`}
        this.setWH(this.SECREEN_WIDTH)
        this.setMinHei(_new)
      }
    },
    methods: {
      transitions(wid, dis, wid2) {
        let transitions = {transition: 'width 0.2s'}
        this.styleMinHeightLeft = {
          ...this.minHeght,
          width: `${wid}px`,
          ...transitions
        }
        this.styleLeftSlot = {display: dis}
        this.styleMainMinHeight = {
          // ...this.minHeght,
          width: `${wid2}px`,
          ...transitions
        }
      },
      //处理左侧的显示隐藏
      transitionLeft() {
        let styleRightWidth = document.querySelector('.thinking-tabs-col5').offsetWidth
        if (styleRightWidth) {
          this.styleRightSlot = {'width': `${this.styleRightWidth}px`}
          this.transitions(0, 'none', this.styleRightWidth + this.styleWidthMain)
          this.arrowIcon = 'ios-arrow-forward'
        } else {
          this.styleRightSlot = {'width': `${this.styleRightWidth}px`}
          this.styleLeftSlot = {'width': `${this.styleRightWidth}px`}
          this.transitions(this.styleRightWidth, 'block', this.styleWidthMain)
          this.arrowIcon = 'ios-arrow-back'
        }
      },
      setMinHei(_new) {
        // this.minHeght = {'height': `${_new - 60}px`}
        this.styleLeftSlot = {...this.minHeght}
        
      },
      //处理的最小宽高
      setWH(wid) {
        let widx = null;
        if (this.type == '3') {
          this.styleRightWidth = wid * .21 > 300 ? 300 : wid * .21;
          widx = wid * .21 > 300 ? wid : wid 
          this.styleWidthMain = widx
        } else widx = wid * .21 > 300 ? wid : wid 
        if (widx) this.styleMainMinHeight = {...this.minHeght, 'width': `${widx}px`}
        let w = `${widx = wid * .21 > 300 ? 300 : wid * .21}px`;
        this.styleLeftSlot = {...this.minHeght, 'width': w}
        this.styleRightSlot = {
          // ...this.minHeght, 
        'width': w}
        this.styleMinHeightLeft = {...this.minHeght, 'width': w}
      }
    },
    mounted() {
      console.log(this.SECREEN_WIDTH,'this.SECREEN_WIDTH')
      console.log(this.SECREEN_HEIGTH,'this.SECREEN_HEIGTH')
      // 修改 min-height 为 height
      // if (this.SECREEN_HEIGTH) this.minHeght = {'height': `${this.SECREEN_HEIGTH - 60}px`}
      if (this.SECREEN_WIDTH) this.setWH(this.SECREEN_WIDTH)
       console.log(this.minHeght,'this.minHeght')
    }
  }
</script>
