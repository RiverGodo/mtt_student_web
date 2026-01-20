const path = require('path')
const fs = require('fs')
const CompressionWebpackPlugin = require('compression-webpack-plugin')
const UglifyJsPlugin = require('uglifyjs-webpack-plugin');

const resolve = dir => {
  return path.join(__dirname, dir)
}
// env 指的是具体哪个项目
// const env = process.env.VUE_APP_CURR_MODE || 'development'
// isProduction 是否要打包，包括替换cdn前缀，代码压缩，等
const isProduction = process.env.NODE_ENV == 'production' ? true : false
// const isProduction = process.env.VUE_APP_CURR_MODE === 'production' || process.env.VUE_APP_CURR_MODE === 'production2';
const PUBLIC_PATH = process.env.VUE_APP_CURR_PUBLIC_PATH || '/'

// fs.writeFileSync(
//   path.join(__dirname, './config/env.js'),
//   `export default '${env}'`
// )
// cdn预加载使用
const externals = {
  'vue': 'Vue',
  'vue-router': 'VueRouter',
  'vuex': 'Vuex',
  'axios': 'axios',
  'js-cookie': 'Cookies',
  // "iview": "iView"
}

const cdn = {
  // css: [ 'https://unpkg.com/iview/dist/styles/iview.css' ],
    js: [
      '//sfile.9mededu.com/libs/js/vue.min.js',
      '//sfile.9mededu.com/libs/js/vue-router.min.js',
      '//sfile.9mededu.com/libs/js/vuex.min.js',
      '//sfile.9mededu.com/libs/js/axios.min.js',
      '//sfile.9mededu.com/libs/js/cookie.min.js',
      // 'https://unpkg.com/iview/dist/iview.min.js',
    ]
}
// 是否使用gzip
const productionGzip = true
// 需要gzip压缩的文件后缀
const productionGzipExtensions = ['js', 'css']
// env === 'production' ? PRO_URL: env === 'testing' ?
// const BASE_URL = env === 'production' ? 'http://sfile.9mededu.com/mtt_student_web/dist/'  
// :env === 'production2' ? 'http://sfile.9mededu.com/mtt_student_web2/dist/'
// :env === 'testing' ? 'http://sfile.9mededu.com/mtt_student_web_test/dist/' 
// :env === 'testingxg' ? 'http://sfile.9mededu.com/mtt_student_test_web_xg/dist/' : '/'

const config = {
  devServer: {
    host: '0.0.0.0',
    port: 9000,
  },
  filenameHashing: true,
  outputDir: './public/dist',
  publicPath: PUBLIC_PATH,
  assetsDir: './', // 静态资源目录
  configureWebpack: config => {
    const myConfig = {}
    // if (env === 'production' || env === 'production2') {
    if (isProduction) {
      config.optimization.splitChunks.cacheGroups = {
        'vender-base': {
          name: 'vender-base',
          test: 'vender-base',
          chunks: 'all'
        },
        'vender-exten': {
          name: 'vender-exten',
          test: 'vender-exten',
          chunks: 'all'
        }
      }
      // 生产环境npm包转CDN
      myConfig.externals = externals

      myConfig.plugins = []
      //构建时开启gzip，降低服务器压缩对CPU资源的占用，服务器也要相应开启gzip
      productionGzip && myConfig.plugins.push(
        new CompressionWebpackPlugin({
          filename: '[path].gz[query]',
          test: new RegExp('\\.(' + productionGzipExtensions.join('|') + ')$'),
          deleteOriginalAssets: false,
          threshold: 8192,
          minRatio: 0.8
        })
      )
      myConfig.performance = {
        hints:false
      }
      myConfig.optimization = {
        minimizer: [
          new UglifyJsPlugin({
            test: /\.js(\?.*)?$/i,
            include: /\/includes/,
            exclude: /\/excludes/,
            cache: true,
            parallel: true,
            sourceMap: true,
            uglifyOptions: {
              warnings: false,
              mangle: true, // Note `mangle.properties` is `false` by default.
              toplevel: false,
              ie8: false,
              keep_fnames: false
            }
          })
        ]
      }
    }
    return myConfig
  },
  chainWebpack: config => {
    config.resolve.alias
      .set('@', resolve('src')) // key,value自行定义，比如.set('@@', resolve('src/components'))
      .set('_c', resolve('src/components'))
      .set('_conf', resolve('config'))
      .set('_static', resolve('static'))
      .set('_mixins', resolve('src/view/mixins'))
      .set('assets', resolve('src/assets'))
      // if (env === 'production' || env === 'production2') {
      if (isProduction) {
        config.output.filename('js/[name].[hash].js').end();
        config.output.chunkFilename('js/[name].[hash].js').end();
        // 为生产环境修改配置...
        config.plugin('extract-css').tap(args => [{
                filename: `css/[name].[hash].css`,
                chunkFilename: `css/[name].[hash].css`
        }])
      }
      // config.output.filename('[name].[hash].js').end(); 
      config.plugin('html').tap(args => {
        args[0].favicon = resolve('public/favicon.ico')
        args[0].chunksSortMode = 'none'
        if (isProduction) {  args[0].cdn = cdn } //添加CDN参数到htmlWebpackPlugin配置中
      return args
    })
    // if (env === 'production' || env === 'production2') { // 生产环境下代码拆分打包
      if (isProduction) { // 生产环境下代码拆分打包
      config.entry('vender-base').add(resolve('src/vendors/vendors.base.js')).end()
      config.entry('vender-exten').add(resolve('src/vendors/vendors.exten.js')).end()
    }
  },
  css: {
    // sourceMap: env === 'development',
    sourceMap: !isProduction,
    loaderOptions: { // 向 CSS 相关的 loader 传递选项
      less: {
        // 使用 less-loader@5 的配置方式
        javascriptEnabled: true
      }
    }
  },
  // 打包时不生成.map文件
  productionSourceMap: false,
  // 关闭ESLINT
  lintOnSave: false
}

module.exports = config
