import Main from "@/view/main";

export const loginRouter = {
    path: "/login",
    name: "login",
    component: () => import ("@/view/login/login.vue"),
};
export const page404 = {
    path: "*",
    name: "error_404",
    component: () => import ("@/view/error-page/404.vue")
};
export const page401 = {
    path: "/401",
    name: "error_401",
    component: () => import ("@/view/error-page/401.vue")
};
export const page500 = {
    path: "/500",
    name: "error_500",
    component: () => import ("@/view/error-page/500.vue")
};
// 作为Main组件的子页面展示但是不在左侧菜单显示的路由写在otherRouter里
export const otherRouter = {
    path: "/",
    name: "main",
    redirect: "/home",
    title: "首页",
    component: Main,
    children: [
        {
            path: "home",
            name: "home",
            component: () => import ("@/view/single-page/home")
        },
        // 个人中心
        {
            path: "personal-center",
            name: "personal-center",
            component: () => import ("@/view/single-page/personal-center/index")
        },
        // // 报告
        // {
        //     path: "view-reports",
        //     name: "view-reports",
        //     component: () => import ("@/view/single-page/personal-center/view-reports")
        // },
        // 新报告
        {
            path: "view-reports",
            name: "view-reports",
            component: () => import ("@/view/single-page/personal-center/view-reports-new")
        },
        // 查询成绩
        {
            path: "query-results",
            name: "query-results",
            component: () => import ("@/view/single-page/QueryResults/index")
        },
        // 新作业 与考试一致
        {
            path: "task-status",
            name: "task-status",
            component: () => import ("@/view/exam/exam-status/index")
        },
        {
            path: "task-case",
            name: "task-case",
            component: () => import ("@/view/exam/case/index.vue")
        },
        {
            path: "/task/:case_id",
            name: "task",
            redirect: "/task/:case_id/patient-case",
            component: () => import ('@/view/single-page/headerPage'),
            children: [
                {
                    path: "interrogation",
                    name: "task-interrogation",
                    component: () => import ("@/view/single-page/Interrogation")
                }, {
                    path: "bodyInspect",
                    name: "task-bodyInspect",
                    component: () => import ("@/view/single-page/bodyInspect")
                }, {
                    path: "assistInspect",
                    name: "task-assistInspect",
                    component: () => import ("@/view/single-page/assistInspect")
                }, {
                    path: "resultInspect",
                    name: "task-resultInspect",
                    component: () => import ("@/view/single-page/resultInspect")
                }, {
                    path: "resultTreat",
                    name: "task-resultTreat",
                    component: () => import ("@/view/single-page/resultTreat")
                },{
                    path: "mock-exam",
                    name: "task-mockExam",
                    component: () => import ("@/view/single-page/MockExam/index")
                }
            ]
        },
        // 考试
        {
            path: "exam-status",
            name: "exam-status",
            component: () => import ("@/view/exam/exam-status/index")
        },
        {
            path: "exam-case",
            name: "exam-case",
            component: () => import ("@/view/exam/case/index.vue")
        },
        {
            path: "/exam/:case_id",
            name: "exam",
            redirect: "/exam/:case_id/patient-case",
            component: () => import ('@/view/single-page/headerPage'),
            children: [
                {
                    path: "interrogation",
                    name: "exam-interrogation",
                    component: () => import ("@/view/single-page/Interrogation")
                }, {
                    path: "bodyInspect",
                    name: "exam-bodyInspect",
                    component: () => import ("@/view/single-page/bodyInspect")
                }, {
                    path: "assistInspect",
                    name: "exam-assistInspect",
                    component: () => import ("@/view/single-page/assistInspect")
                }, {
                    path: "resultInspect",
                    name: "exam-resultInspect",
                    component: () => import ("@/view/single-page/resultInspect")
                }, {
                    path: "resultTreat",
                    name: "exam-resultTreat",
                    component: () => import ("@/view/single-page/resultTreat")
                },{
                    path: "mock-exam",
                    name: "mockExam",
                    component: () => import ("@/view/single-page/MockExam/index")
                }
            ]
        },
        //考试结束
        {
            path: "end-exam",
            name: "end-exam",
            component: () => import ("@/view/exam/end/index")
        },
        //练习 
        {
            path: "thinking-training",
            name: "thinkingtraining",
            component: () => import ("@/view/single-page/ThinkingTraining")
        },
        {
            path: "exercise/:case_id",
            name: 'exercise',
            redirect: "/exercise/:case_id/interrogation",
            component: () => import ('@/view/single-page/headerPage'),
            children: [
                {
                    path: "interrogation",
                    name: "interrogation",
                    component: () => import ("@/view/single-page/InterrogationNew")
                }, {
                    path: "bodyInspect",
                    name: "bodyInspect",
                    component: () => import ("@/view/single-page/InterrogationNew")
                }, {
                    path: "assistInspect",
                    name: "assistInspect",
                    component: () => import ("@/view/single-page/InterrogationNew")
                }, {
                    path: "resultInspect",
                    name: "resultInspect",
                    component: () => import ("@/view/single-page/InterrogationNew")
                }, {
                    path: "resultTreat",
                    name: "resultTreat",
                    component: () => import ("@/view/single-page/InterrogationNew")
                },
                {
                    path: "mock-exam",
                    name: "mock-exam",
                    component: () => import ("@/view/single-page/MockExam/index")
                }
            ]
        },
        //练习结束
        {
            path: "end-exercise",
            name: "end-exercise",
            component: () => import ("@/view/exam/end/index")
        },
        //作业 与练习一致
        {
            path: "task-training",
            name: "task-training",
            component: () => import ("@/view/single-page/ThinkingTraining")
        },
        {
            path: "task/:case_id",
            name: 'tasks',
            redirect: "/task/:case_id/interrogation",
            component: () => import ('@/view/single-page/headerPage'),
            children: [
                {
                    path: "interrogation",
                    name: "taskInterrogation",
                    component: () => import ("@/view/single-page/Interrogation")
                }, {
                    path: "bodyInspect",
                    name: "taskBodyInspect",
                    component: () => import ("@/view/single-page/bodyInspect")
                }, {
                    path: "assistInspect",
                    name: "taskAssistInspect",
                    component: () => import ("@/view/single-page/assistInspect")
                }, {
                    path: "resultInspect",
                    name: "taskResultInspect",
                    component: () => import ("@/view/single-page/resultInspect")
                }, {
                    path: "resultTreat",
                    name: "taskResultTreat",
                    component: () => import ("@/view/single-page/resultTreat")
                },
                {
                    path: "mock-exam",
                    name: "taskMockExam",
                    component: () => import ("@/view/single-page/MockExam/index")
                }
            ]
        },
          //作业结束
         {
            path: "end-task",
            name: "end-task",
            component: () => import ("@/view/exam/end/index")
        },
        // 思维导图
        {
            path: "mind-mapping",
            name: "mind-mapping",
            component: () => import ("@/view/mind-mapping")
        },
        // 理论练习
        {
            path: "theoretical-exercises",
            name: "theoreticalExercises",
            component: () => import ("@/view/single-page/theoreticalExercises")
        },
        // 理论练习开始前置信息
        {
            path: "theoretical-exercise-before",
            name: "theoreticalExerciseBefore",
            component: () => import ("@/view/single-page/theoreticalExercises/beforeExercise")
        },
        // 理论练习做题
        {
            path: "theoretical-exercise-doing",
            name: "theoreticalExerciseDoing",
            component: () => import ("@/view/single-page/theoreticalExercises/doingExercise")
        },
    ]
};
export default [loginRouter,otherRouter,page500,page401,page404];
