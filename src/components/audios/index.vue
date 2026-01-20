<template>
<span>
    <img class="detail-audio-img" :src="audioImg" @click="baseAutodio" />
    <audio :autoplay="autoplay" :class="keys" :src="baseAutoplay"></audio>
</span>
</template>
<script>
import types from '@/types'
import audioImg from '_static/Icon/15-audio.png'
import Url from '_conf/media'
export default {
  props:{
      keys:{...types.PropsString()},
      autoplayUrl:{...types.PropsString()}
  },
  data () {
    return {
      autoplay: false,
      baseAutoplay: '',
      audioImg
    }
  },
  methods: {
    baseAutodio(){
       this.$nextTick(() => {
        let setClass = () => {
           this.baseAutoplay =  Url + this.autoplayUrl;
        }
        let setAudio = () => {
          let audios = document.querySelector('.' + this.keys);
          this.autoplay = !this.autoplay;
          if(audios){
            if(this.autoplay) audios.play()
            else audios.pause()
          } 
        }
       (() => {
          return new Promise((resolve) => {
            setClass()
            resolve()
          }).then(() => {
            setAudio()
          })
        })()
      })
    }
  }
}
</script>
<style scoped>
.detail-audio-img{
    margin-left: 10px;
    width: 10.7px;
    height: 11px;
}
</style>
