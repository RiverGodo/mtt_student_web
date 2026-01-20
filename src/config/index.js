import store from '@/store'
import Url from '_conf/media'
import Vue from 'vue';
window.$ActivePage = new Vue()
export default {
  /*  token在Cookie中存储的天数，默认1天 */
  cookieExpires: 1,
  useI18n: false,
  // 为小于10的数字添加0
  addZero(data) {
    if (typeof data === 'number') return data < 10 ? '0' + data : data + ''
  },
  // 病情描述者
  setSelf(t) {
    switch (t) {
      case 'Self':
        return '本人'
        break
      case 'Others':
        return '他人'
        break
      case 'SelfAndOthers':
        return '本人和他人'
        break
    }
  },
  //radio checkbox 处理图标
  setCheckmarkIcon(i, classs, type) {
    let all = document.querySelectorAll(classs)
    let clearFn = () => {
      all.forEach((t) => {
        if (t.lastChild.classList.contains('checkmark-show')) {
          t.lastChild.classList.remove('checkmark-show')
          t.lastChild.classList.add('checkmark-hide')
        }
      })
    }
    if (i === 'clear') clearFn()
    else {
      let doc = document.querySelectorAll(classs)[i]
      if (doc) {
        if (type && type == 'radio') clearFn()
        let last = doc.lastChild
        if (last.classList.contains('checkmark-show')) {
          console.log(last, 'tt');
          last.classList.remove('checkmark-show')
          last.classList.add('checkmark-hide')
        } else {
          last.classList.add('checkmark-show')
          last.classList.remove('checkmark-hide')
        }
      }
    }
  },
  // 格式化日期 YYYY/MM/DD HH:MM:SS
  formatTime(times) {
    return (times instanceof Date === true)
      ? times.getFullYear() + '/' + this.addZero(times.getMonth() + 1) + '/' + this.addZero(times.getDate()) + ' ' + this.addZero(times.getHours()) +
      ':' + this.addZero(times.getMinutes()) + ':' + this.addZero(times.getSeconds()) : times
  },
  setABC(i) {
    let arr = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']
    return arr[i]
  },
  getDiagnosisType(n) {
    const DATA = ['主要', '次要', '鉴别'];
    return DATA[n - 1]
  },
  // 处理 replace(/^ null$/g, '"-"') replace(/""/g, '"-"')
  setDataK(t) {
    for (let name in t) {
      if (t[name] === '' || t[name] == null) t[name] = '-'
      else if (typeof (t[name]) === 'object') this.setDataK(t[name])
    }
    return t
  },
  getDiagnosisName(text) {
    let d = { 'PrincipalDiagnosis': '主要', 'SecondaryDiagnosis': '次要', 'DifferentialDiagnosis': '鉴别' }
    return d[text]
  },
  // 获取证件类型
  getIdType(n) {
    if (!n || n == '-') return '-'
    let d = ['身份证', '工作证', '手机号', '学生证', '护照']
    return d[n - 1]
  },
  /*生成JSON 对象属性 至少2个  最多4个 */
  // 例如
  // [x, y] = ['name', 'age']
  // arr = [['天涯',26],['天下',22]]
  // 调用方法后的结果 [{name:'天涯'，age:26},{name:'天下'，age:22}]
  generateJSON: ([x, y, z, m], arr) => {
    let ar = []
    arr.map(it => {
      let base = { [x]: it[0], [y]: it[1] }
      let obj = { ...base }
      if (it.length > 2) {
        obj = Object.is(it.length, 3)
          ? { ...base, [z]: it[2] }
          : { ...base, [z]: it[2], [m]: it[3] }
      }
      ar.push(obj)
    })
    return ar
  },
  /*生成JSON 对象属性 至5个  最多7个  同上*/
  generateJSONMax: ([x, y, z, m, n, f, h], arr) => {
    let ar = []
    arr.map(it => {
      let base = {
        [x]: it[0],
        [y]: it[1],
        [z]: it[2],
        [m]: it[3],
        [n]: it[4]
      }
      let obj = { ...base }
      if (it.length > 5) {
        obj = Object.is(it.length, 6)
          ? { ...base, [f]: it[5] }
          : { ...base, [f]: it[5], [h]: it[6] }
      }
      ar.push(obj)
    })
    return ar
  },
  handleTitle(t, i) {
    let t1 = '';
    if (t.result_media_url) {
      let url = t.result_media_url.split('/')
      let tit = url[url.length - 1].split('.')
      let reg = new RegExp("[\\u4E00-\\u9FFF]+", "g");
      t1 = reg.test(tit[0]) ? tit[0] : url[url.length - 2]
      return t1 || `检查结果${i + 1}`
    }
    return ''
  },
  /* 设置 class 为 clas 的高度 */
  setHeight: (doc, clas, type) => {
    let heights = document.querySelector(clas)
    let d = type === 2 ? 70 : 60
    if (heights) heights.style.height = `${doc - d}px`
  },
  /* 深拷贝 */
  copy: function (obj1, obj2) {
    var obj2 = obj2 || {};
    for (let name in obj1) {
      if (obj1[name] != null) {
        if (typeof obj1[name] === "object") {
          obj2[name] = obj1[name].constructor === Array ? [] : {};
          this.copy(obj1[name], obj2[name]);
        } else {
          obj2[name] = obj1[name];
        }
      } else {
        obj2[name] = null;
      }
    }
    return obj2; //然后在把复制好的对象给return出去
  },
  getRem() {
    let screenWid = window.screen.width
    return screenWid > 1441 ? 50 : 38
  },
  /* 音频数据处理 */
  setAudioList(list, type) {
    let d = []
    if (list && list.length > 0) {
      list.map((it) => {
        let l = it.content;
        if (l instanceof Object) {
          if (l.result && (l.result[0].result_media_type === 'Audio' || l.result[0].result_media_type === 'audio')) {
            l.result.forEach((item, index) => {
              // 添加对应的 type
              if (Array.isArray(item.detail) && item.detail.length > 0) {
                item.detail.forEach(m => {
                  let t = type === 3 ? it.type + '我的诊断' : type ? it.type + '诊断分析' : it.type
                  d.push({ type: t, url: m.result_media_url, id: +(it.id + '' + m.id), checked: false })
                });
              }
            })
          }
        }
        let arr = null;
        if (l instanceof Array) {
          l.map((t) => {
            if (t.arr) {
              arr = t.arr
              if (typeof arr == 'string') arr = JSON.parse(arr)
              if (arr instanceof Array && arr.length > 0) {
                arr.map((k) => {
                  let a = k.content;
                  if (Array.isArray(a.result) && a.result.length > 0) {
                    a.result.forEach(item => {
                      item.detail.forEach(m => {
                        let t = type ? it.type + '诊断分析' : it.type
                        d.push({ type: t, url: m.result_media_url, id: +(it.id + '' + m.id), checked: false })
                      });
                    })
                  }
                  // if(k.content.result_media_type == 'audio'){
                  //     // 添加 对应的 type
                  //     d.push({type: type ? it.type+'诊断分析' : it.type, url: k.content.result_media_url, id: +(it.id+''+k.id+''+k.content.id), checked: false})
                  //   }
                })
              }
            }
          })
        }
      })
    }
    return d
  },
  typeText(t1) {
    let reg = new RegExp("[\\u4E00-\\u9FFF]+", "g");
    if (!reg.test(t1)) {
      switch (t1) {
        case 1:
          return '问诊'
          break;
        case 2:
          return '体格检查'
          break;
        case 3:
          return '辅助检查'
          break;
      }
    }
    return t1
  },
  // 处理table replace(/^ null$/g, '"-"') replace(/""/g, '"-"')
  setDataInit(d) {
    d.map((t) => {
      for (let name in t) {
        if (t[name] === '' || t[name] == null) t[name] = '-'
      }
    })
    return d
  },
  /* 继续练习/考试 */
  nextStep(state) {
    // 默认到问诊页面
    let _u = 'interrogation';
    if (state) {
      switch (Math.trunc(state)) {
        case 1:
          _u = "interrogation"; // 问诊页面
          break;
        case 2:
          _u = "bodyInspect"; // 体格检查页面
          break;
        case 3:
          _u = "assistInspect"; // 辅助检查页面
          break;
        case 4:
          _u = "resultInspect"; // 诊断分析页面
          break;
        case 5:
          _u = "resultTreat"; // 处置治疗页面
          break;
        case 6:
          _u = "mock-exam"; // 模拟考试页面
          break;
      }
    }
    return _u
  },
  // 判断路由的path
  routePath(route) {
    return route.path.split('/')[3]
  },
  // 事件对象e的layerX和layerY属性表示Canvas内部坐标系中的坐标。但是这个属性Opera不支持，Safari也打算移除，所以要做一些兼容写法：
  getEventPosition(ev) {
    var x, y;
    if (ev.layerX || ev.layerX == 0) {
      x = ev.layerX;
      y = ev.layerY;
    } else if (ev.offsetX || ev.offsetX == 0) { // Opera
      x = ev.offsetX;
      y = ev.offsetY;
    }
    return { x: x, y: y };
  },
  //判断月份
  getMonth(val) {
    switch (val) {
      case 1:
        return 31;
        break
      case 2:
        return 28;
        break
      case 3:
        return 31;
        break
      case 4:
        return 30;
        break
      case 5:
        return 31;
        break
      case 6:
        return 30;
        break
      case 7:
        return 31;
        break
      case 8:
        return 31;
        break
      case 9:
        return 30;
        break
      case 10:
        return 31;
        break
      case 11:
        return 30;
        break
      case 12:
        return 31;
        break
    }
  },
  // 将主要，次要，鉴别 type 和 数字类型 type做对应
  translateDiagnosisFromStringToNumber(string) {
    let number = -1
    switch (string) {
      case "PrincipalDiagnosis":
        number = 1
        break;
      case "SecondaryDiagnosis":
        number = 2
        break;
      case "DifferentialDiagnosis":
        number = 3
        break;
      default:
        break;
    }
    return number
  }
}
