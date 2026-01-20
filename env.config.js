module.exports = {
    apps: [{
        // 生产环境
        name: "mtt_student_web",
        // 项目启动入口文件
        script: "./public/prod.js",
        // 项目环境变量
        env: {
            "NODE_ENV": "production",
            "PORT": 8010
        }
    },
    {
        // 生产环境
        name: "mtt_student_web2",
        // 项目启动入口文件
        script: "./public/prod.js",
        // 项目环境变量
        env: {
            "NODE_ENV": "production2",
            "PORT": 8013
        }
    }, 
    {
        // 测试环境
        name: "mtt_student_web_test",
        script: "./public/prod.js",
        env: {
            "NODE_ENV": "test",
            "PORT": 8510
        }
    },
    {
        // 学格测试环境
        name: "mtt_student_test_web_xg",
        script: "./public/prod.js",
        env: {
            "NODE_ENV": "testingxg",
            "PORT": 8512
        }
    }
    ]
}