<template>
   <div class="panel-segmentation" >
     <div class="panel-segmentation-flex">
       <div class="panel-segmentation-left">
         <Split v-model="split1" min="100px" @on-moving="move">
            <div slot="left" class="panel-segmentation-slot-left">
                <slot name="left"></slot>
              </div>
              <div class="panel-mian-sty" slot="right">
                  <slot name="main"></slot>
              </div>
          </Split>
       </div>
       <div class="panel-segmentation-right">
         <slot name="right" class="demo-split-pane"></slot>
       </div>
     </div>
    </div>
</template>
<script>
import { mapState } from 'vuex'
export default {
  data () {
    return {
       split1: 0.259,
       panelStyl: {}
    }
  },
  methods: {
    move(){
      this.split1 = this.split1 > 0.6 ? 0.6 : this.split1 < 0.259 ? 0.259 : this.split1;
      this.$store.commit('SET_TYPEINQUIRY_MAIN_WIDTH',this.split1 * (this.SECREEN_WIDTH * .79))
    },
    setWH(w,h){
      console.log(w, h,'hhh')
      this.panelStyl = {'width':`${w}px`,'height': `${h - 60}px`}
    }
  },
  computed: {
    ...mapState(['SECREEN_WIDTH', 'SECREEN_HEIGTH'])
  },
  watch: {
    SECREEN_WIDTH(_new){
      this.setWH(_new,this.SECREEN_HEIGTH)
    },
    SECREEN_HEIGTH(_new){
      this.setWH(this.SECREEN_WIDTH,_new)
    }
  },
  mounted () {
    this.setWH(this.SECREEN_WIDTH,this.SECREEN_HEIGTH)
    this.$store.commit('SET_TYPEINQUIRY_MAIN_WIDTH',this.split1 * (this.SECREEN_WIDTH * .79))
  }
}
</script>
<style scoped lang="less">
@import './index.less';
.panel-mian-sty{
  height: 100%;
}
</style>
