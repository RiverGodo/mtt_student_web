<template>
  <Modal v-model="show" :title="title" :width="590" @on-cancel="closeModal"  :mask-closable=false :footer-hide="true" >
    <div class="personal">
        <div class="personal-main">
          <upload-panel class="upload-head-img" :resourse="formValidate.img_url" :upload-config="uploadConfig" @uploadcomplete="uploadcomplete" :maxFileSize="2">
          </upload-panel>
          <Form ref="formValidate" class="personal-form" :model="formValidate" :rules="ruleValidate" :label-width="80">
            <FormItem prop="realname" >
                <template slot="label">真实姓名</template>
                <Input v-model="formValidate.realname" placeholder="请输入真实姓名"></Input>
            </FormItem>
            <FormItem prop="sex" >
                <template slot="label"><span class="form-label">性别</span></template>
                <Select v-model="formValidate.sex" placeholder="请选择性别">
                  <Option :value="0">女</Option><Option :value="1">男</Option>
                </Select>
            </FormItem>
            <FormItem>
                <template slot="label"><span class="form-label2">手机号</span></template>
                <Input v-model="formValidate.phone" placeholder="请输入手机号"></Input>
            </FormItem>
            <FormItem label="证件类型">
                <Input v-model="formValidate.id_name" disabled></Input>
            </FormItem>
            <FormItem label="证件号码">
                <Input v-model="formValidate.id_num" disabled></Input>
            </FormItem>
            <FormItem label="账号密码" prop="pwd">
                <Input type="password" v-model="formValidate.pwd" placeholder="请输入账号密码"></Input>
            </FormItem>
          </Form>
          <Button class="btn-orange" type="primary" @click="handleSubmit('formValidate')">保存</Button>
        </div>
      </div>
  </Modal>
</template>

<script>
import UploadPanel from './UploadPanel'
import host from '../../config/oss-host'
import { postData } from '@/api/postData'
export default {
    components: { UploadPanel },
    props:{
        title: {
          type: String,
          default: ''
        },
        showModal: {
            type: Boolean,
            default: false
        },
        detailData: {
          type: Object,
          default: () => {}
        }
    },
    data (){
         const phone = (rule, value, callback) => {
            if (value === '') callback(new Error('请输入手机号'));
            else {
                var filter=/^1[3|4|5|7|8][0-9]{9}$/; 
                if(filter.test(value)) callback();
                else callback(new Error('请输入11位手机号'));
            }
        };
        const validatePass = (rule, value, callback) => {
            if (value === '')  callback(new Error('请输入账号密码'));
            else {
                var filter=/^[a-zA-Z0-9]{4,12}$/; 
                if(filter.test(value))  callback();
                else callback(new Error('请输入至少4位最多12位的字母或数字'));
            }
        };
        return{
            show: false,
            host,
            formValidate: {
                pwd: 123456
            },
            uploadConfig: {
                bucket: 'jhyl-static-file',
                dir: 'production',
                type: 1
            },
            ruleValidate: {
                realname: { required: true, message: '请输入真实姓名', trigger: 'blur' },
                sex: { required: true, message: '请选择性别' },
                phone: { validator: phone },
                pwd: { required: true, validator: validatePass }
            },
        }
    },
    watch:{
        showModal(_new){
            this.ModalState(_new)
        },
        detailData(_new){
          let d = this.$config.copy(_new, {})
          this.formValidate.realname = d.realname
          this.formValidate.phone = d.phone
          this.formValidate.img_url = d.img_url
          this.formValidate.sex = d.sex // === 0 || d.sex ? d.sex : 1
          this.formValidate.pwd = 123456
          this.formValidate.id_num = d.id_num
          this.formValidate.id_name = this.$config.getIdType(d.id_type)
        }
    },
    methods: {
        uploadcomplete(res){
            this.formValidate.img_url = res
        },
        closeModal(){
            this.show = false;
            this.$emit("close")
        },
        ModalState(_new){
            this.show = _new
        },
        handleSubmit(name){
            let d = {}
            d.realname = this.formValidate.realname
            d.phone = this.formValidate.phone
            d.img_url = this.formValidate.img_url
            d.sex = this.formValidate.sex
            d.pwd = this.formValidate.pwd 
            if(d.pwd == 123456) delete d.pwd
            this.preservation(name, d,'user/modifyUserInfo')
        },
        preservation(name,d,url){
            this.$refs[name].validate((valid) => {
            if(valid){
                postData(url, d).then((res) => {
                    if(res.res_code == 1){
                        this.$Message.success(res.msg);
                        let ds = this.$config.copy(d,{})
                        this.closeModal()
                        this.$store.commit('SET_USER_INFO', ds)
                    } 
                })
            }
            })
        },
    }
}
</script>
<style lang="less" scoped>
.form-label{
    letter-spacing: 12px;
}
.form-label2{
    letter-spacing: 6px;
}
/deep/.ivu-form-item-label{
    font-size: 14px !important;
    color: #141111 !important;
}
/deep/.ivu-select-selection .ivu-select-placeholder, /deep/.ivu-select-selection .ivu-select-selected-value{
    height: 34px !important;
    line-height: 34px !important;
    font-size: 14px !important
}
/deep/ .ivu-input, /deep/ .ivu-select-selection{
    height: 36px;
    line-height: 36px;
    font-size: 14px;
    color: #141111;
}
.personal-main{
    position: relative;
    .btn-orange{
        width: 120px;
        position: absolute;
        right: 0;
        left: 0;
        margin: auto;
    }
}
/deep/ .ivu-modal-header{background: #fff !important; padding: 0 !important;}
/deep/ .ivu-modal-close .ivu-icon-ios-close{ color:#9397AD !important; }
/deep/ .ivu-modal-header-inner{
    font-family: PingFangSC-Regular !important;
    font-size: 20px !important;
    color: #474C63 !important;
    height: 70px;
    line-height: 70px;
}
/deep/ .ivu-modal-body{
    padding: 40px;
}
/deep/ .upload-head-img.upload-panel .img img,/deep/ .upload-head-img input{
    width: 151px;
    height: 151px;
    border-radius: 100px;
}
/deep/ .upload-panel .img{
  border: none
}
</style>
