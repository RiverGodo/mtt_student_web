export default [
    {
        level: 1,
        name: '高血压',
        show_type: true, // true --> #Fbebe2  false -- >f0f1f6
        btn_type: true, //true --> + false --> -
    },
    {
        level: 1,
        name: '高血压检测',
        show_type: true,
        btn_type: true
    },
    {
        level: 1,
        name: '问诊',
        show_type: false,
        btn_type: true,
        direction: true,  //true --> left  false --> right
        question_list: [
            {  question: '问题1' },
            {  question: '问题2' },
            {  question: '问题3' }
        ]
    },
    {
        level: 1,
        name: '体格检查',
        show_type: false,
        btn_type: true,
        direction: true,  
        question_list: [
            {  question: '问题1' },
            {  question: '问题2' }
        ]
    },
    {
        level: 2,
        is_branch: true, //true --- 分  false --- 合
        main_list: [
            [
                {
                    name: '高血压--A',
                    show_type: true,
                    btn_type: true,
                },
                {
                    name: '问诊-----------A',
                    show_type: false,
                    btn_type: true,
                },
            ],
           [
            {
                name: '高血压--B',
                show_type: true,
                btn_type: true,
            },
            {
                name: '问诊---------B',
                show_type: false,
                btn_type: true,
                direction: true,  //true --> left  false --> right
                question_list: [
                    {  question: '问题1' },
                    {  question: '问：什么时候开始的？' },
                    {  question: '问：是表面疼还是脑袋里面疼？ ------B' }
                ]
            },
            {
                name: '辅助检查--B',
                show_type: true,
                btn_type: true,
            }
           ],
           [
            {
                name: '高血压--C',
                show_type: true,
                btn_type: true,
            },
            {
                name: '问诊---------C',
                show_type: false,
                btn_type: true,
                direction: true,  //true --> left  false --> right
                question_list: [
                    {  question: '问题1' },
                    {  question: '问题2' },
                    {  question: '问：是表面疼还是脑袋里面疼？' }
                ]
            },
           ]
            // {
            //     name: '高血压--D',
            //     show_type: true,
            //     btn_type: true,
            // }
        ]
    },
    // {
    //     level: 2, // 分 2级
    //     is_branch: false, //true --- 分  false --- 合
    //     list: [
    //         {
    //             name: '低血压--A',
    //             show_type: false,
    //             btn_type: true,
    //         },
    //         {
    //             name: '低血压--B',
    //             show_type: false,
    //             btn_type: true,
    //         }
    //     ]
    // },
]

