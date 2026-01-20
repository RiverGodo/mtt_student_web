<template>
    <Modal class="unscramble-mod" :styles="{'top':'17.6%','height':'600px'}" v-model="unscrambleModalShow" width="700"
           @on-cancel="close">
        <Tabs id="unscramble-mod-tabs" v-model="unscrambleTab">
            <TabPane v-for="(it,index) in list" :key="index" :label="it.label" :name="it.name">
                <div v-if="it.label=='学生解读'" class="unscramble-mod-content">
                    <h3 class="unscramble-mod-title">辅助检查</h3>
                    <Input class="unscramble-mod-textarea" v-model.trim="it.textarea" type="textarea" :rows="14"
                           placeholder="请输入内容"/>
                </div>
                <div v-else class="unscramble-mod-content">
                    <h3 class="unscramble-mod-title2">辅助检查</h3>
                    <div class="unscramble-mod-main-content">
                        <p class="unscramble-mod-main-content-p">
                            心脏病是一类比较常见的循环系统疾病。循环系统由心脏、血管和调节血液循环的神经体液组织构成，循环系统疾病也称为心血管病，包括上述所有组织器官的疾病，在内。</p>

                        <p class="unscramble-mod-main-content-p">病症:心脏病 就诊医院: 哈佛大学医学院教学附属波士顿儿童医院
                            就诊疗效:出生后通过心脏直视手术移除了肺动脉。天性心脏病:是指出生后因各种病因作用而导致的心脏异常,如冠状动脉粥样硬化性心脏病(冠心病)、风湿性心脏病、肥厚型心肌病、扩张型心肌病、高血压性心脏病。</p>

                        <p class="unscramble-mod-main-content-p">
                            心脏病是一类比较常见的循环系统疾病。循环系统由心脏、血管和调节血液循环的神经体液组织构成，循环系统疾病也称为心血管病，包括上述所有组织器官的疾病，在内。</p>

                        <p class="unscramble-mod-main-content-p">病症:心脏病 就诊医院: 哈佛大学医学院教学附属波士顿儿童医院
                            就诊疗效:出生后通过心脏直视手术移除了肺动脉。天性心脏病:是指出生后因各种病因作用而导致的心脏异常,如冠状动脉粥样硬化性心脏病(冠心病)、风湿性心脏病、肥厚型心肌病、扩张型心肌病、高血压性心脏病。</p>
                    </div>
                </div>
            </TabPane>
        </Tabs>
        <div class="unscramble-mod-foot" slot="footer">
            <Button class="unscramble-mod-btn" @click="unscramble" type="primary" size="large">确定</Button>
        </div>
    </Modal>
</template>
<script>
  import './index.css'
  import types from '@/types'
  import {postData} from '@/api/postData'
  import {getData} from '@/api/data'

  export default {
    props: {
      typeTitle: {...types.PropsString()},
      unscrambleShow: {...types.PropsBoolean()},
      regionId: {...types.PropsNumber()}
    },
    watch: {
      unscrambleShow(_new) {
        this.unscrambleModalShow = _new
        // if(_new) this.list[0].textarea = ''
      }
    },
    data() {
      return {
        unscrambleTab: '学生解读',
        unscrambleModalShow: false,
        list: [{label: "学生解读", name: '学生解读', textarea: ""}, {
          label: "专家解读", name: '专家解读', textarea:
            '心脏病是一类比较常见的循环系统疾病。循环系统由心脏、血管和调节血液循环的神经体液组织构成，循环系统疾病也称为心血管病，包括上述所有组织器官的疾病，在内'
        }],
      }
    },
    methods: {
      close() {
        if (this.list[0].textarea) this.$emit('close-modal', false)
        else this.$emit('unsolved-modal', false)
        this.unscrambleModalShow = false;
      },
      // 新增解读
      unscramble() {
        let val = this.unscrambleTab === '学生解读' ? this.list[0].textarea : this.list[1].textarea
        let d = {type: this.typeTitle, decode: {content: val, label: this.unscrambleTab}, child_id: this.regionId}
        if (this.list[0].textarea) {
          postData('train/addStudentDecode', d).then((res) => {
            if (res) {
              this.$Message.success('解读成功');
              this.close()
            }
          })
        } else this.$Message.warning('请输入内容');
      },
      //获取解读内容
      getReading() {
        getData('train/getStudentDecode', {child_id: this.regionId}).then(res => {
          if (res.data.length) {
            this.list[0].textarea = JSON.parse(res.data[res.data.length - 1].content).content
          }
        })
      }
    },
    mounted() {
      this.unscrambleModalShow = this.unscrambleShow
      this.getReading()
    }
  }
</script>
<style scoped>
    /deep/ .ivu-modal-content {
        height: 600px;
    }
    /deep/ .ivu-modal-body {
        height: 500px;
        box-sizing: border-box
    }
    /deep/ .ivu-modal-footer {
        padding-top: 0px;
    }
    /deep/ .ivu-input {
        resize: none
    }
</style>

