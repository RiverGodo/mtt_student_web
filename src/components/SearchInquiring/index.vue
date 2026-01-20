<template>
  <div class="add-diagnosis">
    <div class="add-diagnosis-main">
      <img v-if="showInput" class="add-diagnosis-search" :src="search">
      <Input v-if="showInput" v-model='condition' @on-change="diagnosis" @on-focus="diagnosis" clearable class="add-diagnosis-input" :placeholder="placeholders" />
      <div class="add-diagnosis-list">
        <div class="add-diagnosis-list-content" v-if="list&&list.length>0" v-for="(it,index) in list" :key="index">
          <img class="add-diagnosis-img" v-if="it.img" :src="it.img" />
          <span v-if='it.background' :style="{'background':it.background}" class="add-diagnosis-circular"></span>
          <span class="add-diagnosis-text">{{it.text}}</span>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import './index.css'
import search from '_static/Icon/search.png'
import types from '@/types'
export default {
  props: {
    placeholders: {
      ...types.PropsString()
    },
    list: {
      ...types.PropsArray()
    },
    inputs: {
      ...types.PropsString()
    },
    showInput: {
      ...types.PropsBoolean(true)
    }
  },
  watch: {
    inputs (_new) {
      this.condition = _new
    }
  },
  data () {
    return {
      condition: '',
      search: search
    }
  },
  methods: {
    diagnosis () {
      this.$emit('search', this.condition)
    }
  },
  mounted(){
    this.condition = this.inputs
  }
}
</script>
