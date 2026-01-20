<template>
     <Modal :width="700" transfer v-model="modal1" :title="title" footer-hide @on-cancel="cancel">
        <Tabs class="rank-tab" v-if="type == 1" type="card">
            <TabPane label="练习次数">
                <Table :columns="columns1" :data="data1"></Table>
            </TabPane>
            <TabPane label="近10次平均分">
                <Table :columns="columns2" :data="data2"></Table>
            </TabPane>
        </Tabs>
        <Tabs class="rank-tab" v-if="type == 2" type="card">
            <TabPane label="综合排名">
                <Table :columns="columns3" :data="data3"></Table>
            </TabPane>
        </Tabs>
    </Modal>
</template>

<script>
    export default {
        props: {
            title: {},
            isShow: {},
            type: {}
        },
        name: '',
        data() {
            return {
                columns1: [
                    {
                        title: '排名',
                        type: 'index',
                        width: 100,
                        align: 'center'
                    },
                    {
                        title: '姓名',
                        key: 'realname'
                    },
                    {
                        title: '学习次数',
                        key: 'r_count',
                        align: 'center'
                    },
                ],
                columns2: [
                    {
                        title: '排名',
                        type: 'index',
                        width: 100,
                        align: 'center'
                    },
                    {
                        title: '名称',
                        key: 'realname'
                    },
                    {
                        title: '近10次平均分',
                        key: 'avg_score',
                        align: 'center'
                    },
                ],
                columns3: [
                    {
                        title: '排名',
                        type: 'index',
                        width: 100,
                        align: 'center'
                    },
                    {
                        title: '姓名',
                        key: 'realname'
                    },
                    {
                        title: '综合评分',
                        key: 'avg_score',
                        align: 'center'
                    },
                ],
                data1: [],
                data2: [],
                data3: [],
                modal1: false
            }
        },
        watch: {
            isShow(_new){
                this.modal1 = _new
                if(_new) {
                    this.getDate()
                }
            },
        },
        methods: {
            cancel(){
                this.modal1 = false
                this.$emit("close")
            },
            getList(url, name){
                let d = JSON.parse(localStorage.getItem('USERINFO'))
                PostData(url,{grade_id: +d.grade_id,page_num:1,page_size:9999}).then(r => {
                    r.data.list.forEach(element => {
                        element.r_count = element.count
                    });
                    if(r.res_code ==1) this[name] = r.data.list
                })
            },
            getDate(){
                if(this.type == 1) {
                    this.getList('/v1/user/getCountRank', 'data1')
                    this.getList('/v1/user/getScoreAvgRank', 'data2')
                }
                if(this.type == 2) this.getList('/v1/user/getExamRankList', 'data3')
            }
        }
    }
</script>

<style lang="less" scoped>
    /deep/ .rank-tab{
        /deep/ .ivu-tabs-tab{
            width: auto !important;
            height: auto !important;
            font-family: PingFangSC-Regular;
            font-size: 14px;
            color: #474C63;
            letter-spacing: 0;
            padding: 5px 16px 4px !important;
        }
        /deep/ .ivu-tabs-nav-scroll{
            display: flex;
            justify-content: flex-start;
        }
    }
</style>