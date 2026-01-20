[
    {
        level: 1,
        name: "低钾血症",
        has_child: true,
        show_child: true,
        child: [
            {
                level: 2,
                name: "尿钾鉴定",
                has_child: true,
                show_child: true,
                child: [
                    {
                        level: 3,
                        name: "问诊",
                        has_child: true,
                        show_child: true,
                        child: [
                            {
                                level: 4,
                                name: "问：你是怎么不舒服？",
                                has_child: false
                            },
                            {
                                level: 4,
                                name: "问：什么时候开始的？",
                                has_child: false
                            },
                            {
                                level: 4,
                                name: "问：是表面疼还是脑袋里面疼？",
                                has_child: false
                            },
                            {
                                level: 4,
                                name: "体格检查",
                                has_child: true,
                                show_child: true,
                                child: [
                                    {
                                        level: 5,
                                        name: "胸部视诊：左肺",
                                        has_child: false
                                    },
                                    {
                                        level: 5,
                                        name: "胸部视诊：右肺",
                                        has_child: false
                                    },
                                    {
                                        level: 5,
                                        name: "尿钾<20mmol/L",
                                        has_child: true,
                                        show_child: true,
                                        child: [
                                            {
                                                level: 6,
                                                name: "体格检查",
                                                has_child: true,
                                                show_child: true,
                                                child: [
                                                    {
                                                        level: 7,
                                                        name: "胸部视诊：左肺",
                                                        has_child: false
                                                    },
                                                    {
                                                        level: 7,
                                                        name: "胸部视诊：右肺",
                                                        has_child: false
                                                    },
                                                    {
                                                        level: 7,
                                                        name: "肾脏失钾",
                                                        has_child: true,
                                                        show_child: true
                                                    }
                                                ]
                                            }
                                        ]
                                    },
                                    {
                                        level: 5,
                                        name: "尿钾>20mmol/L",
                                        has_child: true,
                                        child: [{
                                            level: 6,
                                            name: "问诊",
                                            has_child: true,
                                            show_child: true,
                                            child: [
                                                {
                                                    level: 7,
                                                    name: "问：什么时候开始的？",
                                                    has_child: false
                                                },
                                                {
                                                    level: 7,
                                                    name: "问：是表面疼还是脑袋里面疼？",
                                                    has_child: false
                                                },
                                                {
                                                    level: 7,
                                                    name: "非肾脏失钾",
                                                    has_child: true,
                                                    show_child: true
                                                }
                                            ]
                                        }]
                                    }
                                ]
                            }

                        ]
                    }
                ]
            }
        ]

    },

    {
        level: 8,
        name: "血浆胆固醇水平测定",
        has_child: true,
        show_child: true,
        child: [
            {
                level: 9,
                name: "体格检查",
                has_child: true,
                show_child: true,
                child: [
                    {
                        level: 10,
                        name: "胸部视诊：左肺",
                        has_child: false
                    },
                    {
                        level: 10,
                        name: "胸部视诊：右肺",
                        has_child: false
                    },
                    {
                        level: 10,
                        name: "辅助检查",
                        has_child: true,
                        show_child: true,
                        child: [
                            {
                                level: 11,
                                name: "辅助检查",
                                has_child: true,
                                show_child: true,
                                child: [
                                    {
                                        level: 12,
                                        name: "胸部视诊：左肺",
                                        has_child: false
                                    },
                                    {
                                        level: 12,
                                        name: "胸部视诊：右肺",
                                        has_child: false
                                    },

                                    {
                                        level: 12,
                                        name: "胆固醇增高",
                                        has_child: false
                                    },
                                    {
                                        level: 12,
                                        name: "胆固醇降低/正常",
                                        has_child: false
                                    }
                                ]
                            }
                        ]
                    }
                ]
            }
        ]
    }
]
