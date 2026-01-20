<template>
    <div class="radio-box">
        <RadioGroup v-for="(item, index) in valueList.data" :key="index" v-model="values" @on-change="radios(item)">
            <div class="radios-box-items">
              <Radio :label="item.name" @click.native="checkmarks(index,item)" ref="radio" class="radio">
                  <Tooltip :content="item.name" theme="light" style="width: calc(100% - 42px)">
                      <div class="content-title">{{item.name}}</div>
                      <div slot="content">
                          <div :class="item.name.length<10 ? 'tooltip-unoverflow' : 'tooltip-overflow'">{{item.name}}</div>
                      </div>
                  </Tooltip>
              </Radio>
              <Icon :size="24" color="#5399f7" class="radios-mark-icon checkmark-hide" type="md-checkmark" />
            </div>
        </RadioGroup>
    </div>
</template>

<script>
  import types from '@/types'
  export default {
    name: "index",
    props: {
      valueList: types.PropsObject()
    },
    data() {
      return {
        values: null,
      }
    },
    watch:{
      valueList(val){
          this.$nextTick(() => {
              document.querySelector('.radio').click()
              this.radios(val.data[0])
          })
      }
    },
    methods: {
      checkmarks(i,it){
          this.$nextTick(() => {
              this.$config.setCheckmarkIcon(i,'.radios-box-items', 'radio')
          })
      },
      radios(val) {
          this.$emit('radio-click', val)
      },
    }
  }
</script>

<style scoped>
    .radio-box-input{
        display: none;
    }
    .radio-box-label{
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #474C63;
        margin-left: 13px;
    }
    /deep/ .ivu-radio-inner {
        /*border-radius: unset;*/
        width: 22px;
        height: 22px;
        border-radius: 4px;
        border: 1px solid #9397AD;
    }
    /deep/ .ivu-radio-wrapper {
        font-size: 16px;
        margin-right: 30px;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    /deep/ .ivu-radio .ivu-radio-inner {
        background-position: 1.5px 1.5px;
    }
    /deep/ .ivu-radio-checked .ivu-radio-inner {
        border-color: #5298f7;
    }
    /deep/ .ivu-radio-inner::after {
        display: none;
    }
    .content-title{
        width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    /deep/ .ivu-tooltip-rel{
        width: 100%;
    }
    .radios-box-items{
      position: relative;
    }
    .radios-mark-icon{
        position: absolute;
        left: 25px;
        top: 2px;
        font-weight: 900;
        z-index: 2222;
    }
    .tooltip-unoverflow{

    }
    .tooltip-overflow{
        width: 120px;
        white-space: normal
    }
</style>
