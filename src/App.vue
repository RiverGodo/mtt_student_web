<template>
  <div id="app">
    <router-view :key="$route.fullPath" />
  </div>
</template>
<script>
import { mapMutations } from "vuex";
export default {
  name: "App",
  data() {
    return {
      screenWid: null,
      screenHei: null,
      docApp: document.getElementById("app"),
      bod: document.body
    };
  },
  watch: {
    // 监听窗口的宽
    screenWid(_new) {
      this.$nextTick(() => {
        let screenWid = document.body.offsetWidth
        let heis = screenWid > 1441 ? 24*50 : 24*38
        let wid = _new < heis ? heis : _new;
        const WIDTH = wid < 1200 ? 1200 : wid
        this.SET_WIDTH(WIDTH);
        this.screenWid = WIDTH;
      })
      // this.bodyWH(this.screenWid,this.screenHei)
    },
    // 监听窗口的高
    screenHei(_new) {
      //  > 741 ? _new : 741;
      let hei = _new
      this.SET_HEIGHT(hei);
      this.screenHei = hei;
      // this.bodyWH(this.screenWid,this.screenHei)
    }
  },
  methods: {
    ...mapMutations(["SET_WIDTH", "SET_HEIGHT"]),
    //  设置body、app 的宽高
    // bodyWH(w, h) {
    //   console.log(document.documentElement.clientHeight, h + 80);
    //   let app = document.getElementById("app");
    //   document.body.style.width = w + "px";
    //   document.body.style.height = h + 80 + "px";
    //   app.style.width = w + "px";
    //   app.style.height = h + 80 + "px";
    // },
    // 初始化窗口的宽高
    setWH() {
      this.$nextTick(() => {
        // console.log("初始化窗口的宽高")
        let w = document.body.offsetWidth;
        let he = document.documentElement.clientHeight;
        let h = he - 80;
        let screenWid = document.body.offsetWidth
        let heis = screenWid > 1441 ? 24*50 : 24*38
        let wid = w < heis ? heis : w;
        // < 741 ? 741 : h;
        let hei = h 
        const WIDTH = wid < 1200 ? 1200 : wid
        window.clientWidth = WIDTH;
        window.clientHeight = hei + 80;
        // console.log( window.clientHeight)
        this.screenWid = WIDTH;
        this.screenHei = hei;
      })
    }
  },
  mounted() {
    (window.onresize = () => {
      this.setWH();
    })();
    // this.setWH();
  }
};
</script>
<style lang="less">
@import "./common/font/font.css";
* {
  margin: 0;
  padding: 0;
}
html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  font-size: 50px;
  font-family: PingFangSC-Regular;
}
// (min-device-width:300px) and (max-device-width:900px)
@media only screen and(max-device-width: 1441px) {
  html {
    font-size: 38px;
  }
} /*<=1280的设备*/
@media only screen and(max-device-width: 1920px) and (min-device-width: 1442px) {
  html {
    font-size: 50px;
  }
  body{
    // overflow-x: hidden
  }
  #app {
    // overflow-x: hidden;
    width: 100%;
    height: 100%;
    margin: 0;
  }
} /*<=1920的设备*/

#app {
  width: 100%;
  height: 100%;
  min-width: 24rem;
  margin: 0 auto;
}
button {
  outline: none;
}
</style>
