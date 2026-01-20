<template>
<span>
    <audio id="typeAllAudiosId" :src="baseAutoplayUrl"></audio>
</span>
</template>
<script>
import types from '@/types'
import audioImg from '_static/Icon/15-audio.png'
import Url from '_conf/media'
import { mapState, mapActions } from 'vuex';
import $allAudioHeight from '@/NewVue'
export default {
  props: { currentData: {...types.PropsObject()} },
  data () {
    return {
      baseAutoplayUrl: '',
      baseClass:'audioPlay',
      audioImg,Url
    }
  },
  watch: {
      currentData(_new){
        let list = this.$config.copy(this.AUDIO_LIST,[])
        this.baseAutodio(list,_new)
      }
  },
  computed:{
      ...mapState(['AUDIO_LIST'])
  },
  methods: {
    ...mapActions(['SET_AUDIO_DATA']),
    //音频播放
    setPlay(it, _new){
        console.log(123)
        let getplayUrl = () => {
            this.baseAutoplayUrl = Url + _new.url + '?id=' + _new.id;
            this.baseClass = 'audioPlay'+_new.id
            this.$forceUpdate()
        }
        let audPlay = () => {
            this.$nextTick(() => {
            let aud = document.querySelector('#typeAllAudiosId');
            if(aud){
                if(aud.src !== this.baseAutoplayUrl) {
                    aud.setAttribute('src', this.baseAutoplayUrl)
                    console.log(aud,'this.baseAutoplayUrl',this.baseAutoplayUrl);
                    aud.play()
                }
                else aud.play()
            }
            })
        }
        (() => {
        return new Promise((resolve) => {
            getplayUrl()
            resolve()
        }).then(() => {
            audPlay()
        })
        })()
    },
    //checked 控制音频播放暂停
    baseAutodio(list,_new){
        if(list&&list.length>0){
        list.map((it) => {
                if(it.checked){
                    // 音频暂停
                    let doc = document.querySelector('#typeAllAudiosId');
                    it.checked = false
                    if(doc) doc.pause()
                }else if(!it.checked){
                    if(it.type == _new.type&&it.id == _new.id){
                    it.checked = true
                    this.setPlay(it, _new);
                    }
                }
        })
        this.SET_AUDIO_DATA(list)
        }
    }
  },
  mounted(){
     //  触发音频
    let list = this.$config.copy(this.AUDIO_LIST,[])
    this.baseAutodio(list,this.currentData)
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
