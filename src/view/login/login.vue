<template>

  <div class="content">
    <div class="login" @keydown.enter="handleSubmit">
      <div class="login-title">
      <div class="login-title-c">欢迎进入九划思维训练</div>
      <div class="login-title-e">JiuHua Clinical Thinking Training System</div>
      </div>
      <div>
        <img class="login-img" src="../../../static/Icon/01-1.png" alt="">
      </div>
      <div class="login-con">
        <Card icon="log-in" :bordered="false">
          <Tabs>
            <TabPane style="font-size: 0.56rem" label="用户登陆">
              <div class="form-con">
                <Form ref="loginForm" :model="form" :rules="rules">
                  <FormItem prop="userName" style="height: 1.2rem; margin-bottom: 0.48rem;">
                    <Input v-model="form.userName" placeholder="请输入账号" class="inputFocus" clearable>
                    <span slot="prepend">
                        <img src="../../../static/Icon/phone.png" class="phone-img" alt="">
                    </span>
                    </Input>
                  </FormItem>
                  <FormItem prop="password">
                    <Input type="password" v-model="form.password" placeholder="请输入密码" clearable>
                      <span slot="prepend">
                        <Icon :size="22" type="md-lock"></Icon>
                      </span>
                    </Input>
                  </FormItem>
                  <FormItem style="margin-top: 0.3rem;">
                    <Checkbox @click.prevent.native="change" :indeterminate="indeterminate"><span style="margin-left: 0.2rem;">记住密码</span></Checkbox>
                    <div class="form-forget" @click="forget">忘记密码</div>
                    <Modal v-model="modal" :footer-hide=true :closable=true>
                        <div class="modal-content">
                            <img class="modal-content-img" :src="forgetImg" alt="">
                            <div class="modal-content-title">忘记密码</div>
                            <div class="modal-content-content">请联系管理员</div>
                            <Button class="modal-content-btn" type="primary" @click="forget">确定</Button>
                        </div>
                    </Modal>
                  </FormItem>
                  <FormItem style="margin-top: 0.4rem;">
                    <Button class="form-con-login" @click="handleSubmit" type="primary">登录</Button>
                  </FormItem>
                </Form>
              </div>
            </TabPane>
          </Tabs>
        </Card>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { Base64 } from 'js-base64'
import forgetImg from '_static/Icon/forget.png'
import env from '_conf/env'
import './decode'
import md5 from 'js-md5';
let phone = env === 'development' ? '17615528864' : ''

export default {
  data() {
    return {
      form: {
        userName: phone,
        password: ''
      },
      rules: {
        userName: [
          { required: true, message: '账号不能为空', trigger: 'blur' }
        ],
        password: [{ required: true, message: '密码不能为空', trigger: 'blur' }]
      },
      indeterminate: false,
      modal: false,
      forgetImg
    }
  },
  mounted(){
    console.log('hello world')
    if(localStorage.getItem('Clinical Thinking Training System')){
      let pass = JSON.parse(Base64.decode(localStorage.getItem('Clinical Thinking Training System')).slice(5))
      this.form.password = pass.pass
      this.form.userName = pass.user
      this.indeterminate = pass.indeterminate
    }
  },
  methods: {
    ...mapActions(['handleLogin']),
    // 登录
    handleSubmit() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          let env = process.env.NODE_ENV
          let subdomain = window.location.href.split('.')
          let idn = new idnMapping();
          // ksf yuan2
          let sub = env !== 'production' ? 'gxpeoplehosp' : subdomain&&subdomain[0].split('//')[1]
          let params = {
            username: this.form.userName,
            pwd: md5(this.form.password),
            // pwd: this.form.password,
            subdomain: idn.toUnicode(sub)
          }
          this.handleLogin(params).then(res => {
            console.log(res);
            if(res){
               this.$router.push({ name: 'home' })
               let form = {
                 user: this.form.userName,
                 indeterminate: this.indeterminate,
                 pass: ''
               }
               this.$store.commit('SET_USER_INFO',res)
               let len = res.guide_state.length
               localStorage.setItem('GUIDESTATE', len ? res.guide_state[len-1] : 0)
               if(this.indeterminate) form.pass = this.form.password
               localStorage.setItem('Clinical Thinking Training System',Base64.encode('whale' + JSON.stringify(form)))
             }
          })
        }
      })
    },
    change(){
      this.indeterminate = !this.indeterminate
    },
    forget(){
      this.modal = !this.modal
    }
  },
}
</script>

<style scoped lang="less">
  @import "./login.less";
  @media screen and (max-height: 17.8rem){
    .content{
      min-height: 12.8rem;
      height: 100%;
      width: 100%;
      overflow: hidden;
    }
    .login{
      min-height: 12rem;
      height: 12rem;
      overflow: hidden;
       .login-title{
         height: 6%;
         .login-title-c{
           font-size: 0.8rem;
           padding-top: 3%;
         }
         .login-title-e{
           font-size: 0.48rem
         }
       }
       .login-img{
         top: 30%;
         height: 61%;
         width: 39%;
       }
       .login-con{
         top: 30%;
       }
    }
  }
</style>
