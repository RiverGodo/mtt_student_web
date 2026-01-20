import CaseHead from '_c/case-head.vue'
import { postData } from '@/api/postData'
import TimeLineRecord from '_c/time-line-record.vue'
export default {
    data() {
        return {
            mockDiagnoses: [],
            mockDiagnosesInit: [],
            treats: null,
            objectivetests: [],
            mockDiagnosesList: [],
            treatsData: null
        }
    },
    components: { TimeLineRecord, CaseHead },
    methods: {
        getTreats(d) {
            postData('case/getTreats', { case_id: d || +this.$route.query.case_id, case_diagnosis_id:+this.$route.query.id}).then((res) => {
                if (res.res_code == 1) {
                    // this.treats = this.$config.setDataK(res.data)
                    this.treats = res.data
                    this.treatsData = this.treats
                }
            })
        },
        getObjectivetests(d) {
            postData('case/getObjectivetests', { case_id: d || +this.$route.query.case_id }).then((res) => {
                if (res.res_code == 1) this.objectivetests = res.data
            })
        },
        getMockDiagnoses(d) {
            postData('case/getMockDiagnoses', { case_id: d || +this.$route.query.case_id }).then((res) => {
                if (res.res_code == 1) {
                    this.mockDiagnoses = res.data;
                    
                    this.mockDiagnosesInit = this.$config.copy(res.data, [])


                    this.mockDiagnosesList = res.data
                    this.mockDiagnoses.forEach((item, index) => {
                        if (item.type == 'PrincipalDiagnosis') {
                            this.mockDiagnoses.splice(index, 1)
                            this.mockDiagnoses.unshift(item)
                        }
                        
                    })
                    
                }
            }).then(res => {
                // let asyncWorker = (t,i) => {
                //     // 
                //     return postData('case/getBasis',{case_id: d || +this.$route.query.case_id, case_diagnose_id: t.id}).then((res) => {
                //         if(res.res_code==1) {
                //             this.mockDiagnoses.splice(i,1,{...t,...res.data})
                //         }
                //     })
                // }
                // this.mockDiagnoses.map((item,i) => {
                //     return asyncWorker(item,i);
                // })

                // 获取 评分设置处  主 / 次 / 鉴别 的 解读分析
                this.diagnoseUnscramble = []
                postData('case/getDiagnoseUnscramble', { case_id: d || +this.$route.query.case_id }).then(res => {
                    if (res.res_code == 1) {
                        this.diagnoseUnscramble = res.data
                    }
                    this.request_arr = this.mockDiagnoses.map((item, i) => {
                        return item
                    })
                    this.mockDiagnoses = []
                    this.sendRequest(d)
                })

            })
        },
        sendRequest(d) {
            let api_params = this.request_arr.shift()
            if (api_params) {
                postData('case/getBasis', { case_id: d || +this.$route.query.case_id, case_diagnose_ids: [api_params.id], case_diagnosis_id: +this.$route.query.id }).then((res) => {
                    if (res.res_code == 1) {
                        this.mockDiagnoses.push({ ...api_params, ...res.data[0].basis })
                        this.sendRequest(d)
                    }
                })
            } else {

                // 整理数据
                for (let i = 0; i < this.mockDiagnoses.length; i++) {
                    let item = this.mockDiagnoses[i]
                    
                    item.unscramble = this.diagnoseUnscramble.filter(it => it.type == item.type)[0] || {}
                    item.unscramble.show = false
                    item.support = {
                        talk: [],
                        assist: [],
                        physics: []
                    }
                    item.no_support = {
                        talk: [],
                        assist: [],
                        physics: []
                    }
                    item.talks.forEach(talk => {
                        if (talk.type == "SupportingBasis") {
                            item.support.talk.push(talk)
                        }
                        if (talk.type == "NonSupportingBasis") {
                            item.no_support.talk.push(talk)
                        }
                    })
                    item.assist.forEach(assist => {
                        if (assist.type == "SupportingBasis") {
                            item.support.assist.push(assist)
                        }
                        if (assist.type == "NonSupportingBasis") {
                            item.no_support.assist.push(assist)
                        }
                    })
                    item.physiques.forEach(physics => {
                        if (physics.type == "SupportingBasis") {
                            item.support.physics.push(physics)
                        }
                        if (physics.type == "NonSupportingBasis") {
                            item.no_support.physics.push(physics)
                        }
                    })
                }
                
                let deep_copy = JSON.parse(JSON.stringify(this.mockDiagnoses))
                for (let i = 0; i < deep_copy.length; i++) {
                    let current = deep_copy[i]
                    let next = deep_copy[i + 1]
                    if (!next) {
                        current.unscramble.show = true
                    }
                    else if (next.type != current.type) {
                        current.unscramble.show = true
                    } else {
                        current.unscramble.show = false
                    }
                }

                this.mockDiagnoses = deep_copy
            }

        }
    },
}
