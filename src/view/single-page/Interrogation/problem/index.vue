<template>
  <Card>
    <!-- <p class="problems-title-2">有家族遗传病吗？</p> -->
    <div v-if="problems&&problems.length>0" v-for="(it,index) in problems" :key="index">
      <h3 class="problems-h3">{{it.group_key}}</h3>
      <div v-if="it.data&&it.data.length>0" v-for="(item,index) in it.data" :key="index">
          <p @click="problemCl(index,item)"  class="problems-title">{{item.question}}</p>
      </div>
    </div>
    <div v-if="!problems.length" class="problems-none">暂无内容...</div>
  </Card>
</template>
<script>
import './index.css'
import types from '@/types'
export default {
  props: {
    problems: {
      ...types.PropsArray()
    }
  },
  methods: {
    problemCl (index, val) {
      let clas = document.querySelectorAll('.problems-title')
      for (let i = 0; i < clas.length; i++) {
        clas[i].setAttribute('class', 'problems-title')
      };
      clas[index].setAttribute('class', 'problems-title problems-title-active')
      this.$emit('select-problem', val)
    }
  },
  mounted () {}
}
</script>
