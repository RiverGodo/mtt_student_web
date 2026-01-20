#!/bin/bash
echo "开始编译项目!"
npm run testxg
echo "开始上传静态资源到OSS!"
distPath="./public/dist"
ossPath="oss://jhyl-static-file/mtt_student_test_web_xg/dist"
ossutil64 cp $distPath $ossPath -r -u
echo "上传结束！"
echo "重新启动项目！"
pm2 restart mtt_student_test_web_xg