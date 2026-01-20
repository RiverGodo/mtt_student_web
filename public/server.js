let server = (port) => {
  const fs = require('fs')
  const serve = require('koa-static')
  const Koa = require('koa')
  const app = new Koa()
  app.use(serve(__dirname+'/dist'))
  
  // 开启单页路由跳转
  app.use(async (ctx) => {
    let htmlFile = await (new Promise(function (resolve, reject) {
      fs.readFile(__dirname+'/dist/index.html', (err, data) => {
        if (err) reject(err)
        else resolve(data)
      })
    }))
    ctx.type = 'text/html'
    ctx.body = htmlFile;
  })
  
  app.listen(port, function () {
    console.log('Node app is running, port:', port, '\n\n\n\n\n\n')
  })
}
module.exports = server;
