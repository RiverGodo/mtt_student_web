var fs = require('fs');
var path = require('path');//解析需要遍历的文件夹
var filePath = path.resolve('./src/components/is-end');
//调用文件遍历方法/Users/mac/Desktop/CODE/VsCode/mtt_student_web/src/components/TypeInquiry
 fileDisplay(filePath);
//fileh(filePath)
//替换文件
function fileh(_filedir){
    var content = fs.readFileSync(_filedir, 'utf-8');              
    let b = content.replace(/[^\d]([\d|.]+)px/g,function(){
      let re = Number(Number(arguments[1]/50).toFixed(4))+"rem"
           if(arguments[0][0]!=" "){
                re=arguments[0][0]+re
           }else{
                re=" "+re
           }
           console.log("把"+arguments[0]+"变成了"+re)
           return re
      })
      fs.writeFileSync(_filedir, b)
}
//文件遍历方法
function fileDisplay(filePath){
    //根据文件路径读取文件，返回文件列表
    fs.readdir(filePath,function(err,files){
        if(err){
            console.warn(err)
        }else{
            //遍历读取到的文件列表
            files.forEach(function(filename){
                //获取当前文件的绝对路径
                var filedir = path.join(filePath, filename);
                //根据文件路径获取文件信息，返回一个fs.Stats对象
                fs.stat(filedir,function(eror, stats){
                    if(eror){
                        console.warn('获取文件stats失败');
                    }else{
                        var isFile = stats.isFile();//是文件
                        var isDir = stats.isDirectory();//是文件夹
                        if(isFile){
                            console.log(filedir);
　　　　　　　　　　　　　　　　　// 读取文件内容
                            var content = fs.readFileSync(filedir, 'utf-8');
                       
                            let b = content.replace(/[^\d]([\d|.]+)px/g,function(){
                              let re = Number(Number(arguments[1]/50).toFixed(4))+"rem"
                              // console.log(arguments[0])
                              // console.log(arguments[0][0])
                                   if(arguments[0][0]!=" "){
                                        re=arguments[0][0]+re
                                   }else{
                                        re=" "+re
                                   }
                                   console.log("把"+arguments[0]+"变成了"+re)
                                   return re
                              })
                              fs.writeFileSync(filedir, b)
                        }
                        if(isDir){
                            fileDisplay(filedir);//递归，如果是文件夹，就继续遍历该文件夹下面的文件
                        }
                    }
                })
            });
        }
    });
}





// var a =`.content{
//      width: 100%;
//      height: 100%;
//      background-color: #364073;
//  }
//  .login{
//      //max-width:eval(1440/2);
//      min-width: 1000px;
//      margin: 0 auto;
//      width: 100%;
//      height: 100%;
//      background-color: #364073;
//      position: relative;
//      min-height: 750px;
//      &-con{
//          width: 430px;
//          //height: 400px;
//          position: absolute;
//          right: 6.3%;
//          top: 40.5%;
//          &-header{
//              font-size: 16px;
//              font-weight: 300;
//              text-align: center;
//              padding: 30px 0;
//          }
//          .form-con{
//              padding: 10px 0 0;
//              width: 350px;
//          }
//          .login-tip{
//              font-size: 10px;
//              text-align: center;
//              color: #c3c3c3;
//          }
//          &-phone{
//              height: 60px;
//              width: 350px;
//          }
//          .form-con-login{
//              width: 100%;
//              height: 45px;
//              font-size: 18px;
//              border-radius: 100px;
//          }
//      }
//      &-title{
//          height: 27.3%;
//      }
//      &-title-c{
//          width: 823px;
//          margin: 0 auto;
//          padding-top: 6.9%;
//          font-size: 80px;
//          color: #fff;
//          text-align: center;
//      }
//      &-title-e{
//          width: 823px;
//          margin: 0 auto;
//          font-size: 36px;
//          color: #AFB5D4;
//          text-align: center;
//      }
//      &-img{
//          position: absolute;
//          margin-left: 120px;
//          top: 35.9%;
//          height: 56%;
//          width: 36.4%;
//      }
//      .form-forget{
//          display: inline-block;
//          float: right;
//          font-size: 15px;
//          color: #fff;
//          cursor: pointer;
//      }
//  }
//  .login-content{
//      position: relative;
//      max-width: 1440px;
//      height: 100%;
//      margin: 0 auto;
//  }
//  .phone-img{
//      height: 21px;
//      width: 22px;
//  }
//  .modal-content{
//      text-align: center;
//      font-size: 18px;
 
//      &-img{
//          width: 60px;
//          height: 60px;
//          margin-top: 21px;
//      }
//      &-title{
//          font-family: PingFangSC-Medium;
//          font-size: 24px;
//          color: #474C63;
//          letter-spacing: 2px;
//          text-align: center;
//          margin-top: 17px;
//      }
//      &-content{
//          opacity: 0.8;
//          font-family: PingFangSC-Regular;
//          font-size: 14px;
//          color: #474C63;
//          letter-spacing: 0.64px;
//          text-align: center;
//          margin-top: 5px;
//      }
//      &-btn{
//          width: 125px;
//          height: 46px;
//          margin-top: 20px;
//          font-family: PingFangSC-Regular;
//          font-size: 18px;
//      }
//  }
//  /deep/ .ivu-card{
//      height: 100%;
//      background-color: rgb(103,110,146);
//      background-color: rgba(255,255,255,.3);
//  }
//  /deep/ .nav-text{
//      font-size: 24px;
//      color: rgba(255,255,255,.5);
//  }
//  /deep/ .ivu-tabs-tab-active{
//      color: #fff;
//  }
//  /deep/ .ivu-tabs-tab:hover{
//      color: #fff;
//  }
//  /deep/ .ivu-tabs-bar{
//      width: 350px;
//      border: none;
//      margin-bottom: 10px !important;
//  }
//  /deep/ .ivu-card-body{
//      height: 100%;
//      padding: 35px;
//  }
//  /deep/ .ivu-tabs-ink-bar{
//      height: 3px;
//      display: none;
//  }
//  /deep/ .ivu-input-group-prepend{
//      background-color: #fff;
//      color: #9397AD;
//      border: 0;
//      height: 60px;
//      padding: 0 19px;
//      border: none;
//  }
//  /deep/ .ivu-form-item{
//      margin-bottom: 10px;
//  }
//  /deep/ .ivu-input{
//      height: 60px;
//      font-size: 18px;
//      padding: 0;
//      border: 0;
//  }
//  /deep/ .ivu-checkbox-inner{
//      height: 19px;
//      width: 19px;
//      border: 0;
//      border-radius: 50%;
//      background: #BCC0D5;
//  }
//  /deep/ .ivu-checkbox-inner:after{
//      width: 7px;
//      height: 11px;
//      top: 3px;
//      left: 6px;
//      border-color: rgb(103,110,146);
//  }
//  /deep/ .ivu-checkbox-wrapper{
//      font-size: 15px;
//      color: #FFFFFF;
//  }
//  /deep/ .ivu-input{
//      -webkit-box-shadow: none;
//  }
//  /deep/ .ivu-tabs-nav-scroll{
//      display: flex;
//      justify-content: center;
//  }
//  /deep/ .ivu-tabs-tab-active{
//      font-size: 28px;
//  }
//  /deep/ .ivu-checkbox{
//      transform: rotate(45deg);
//  }
//  /deep/ .ivu-modal-header{
//      border: none;
//  }
//  /deep/ .ivu-modal-footer{
//      border: none;
//  }
//  /deep/ .ivu-modal-content{
//      width: 400px;
//      height: 275px;
//  }
//  /deep/ .ivu-modal{
//      top: 28.3%;
//      width: 275px !important;
//  }
//  /deep/ .ivu-input:focus{
//      box-shadow: none
//  }
//  /deep/ .ivu-input-icon-clear{
//      line-height: 60px;
//  }
//      `


