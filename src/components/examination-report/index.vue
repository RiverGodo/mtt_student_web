<template>
    <Table :height="tableHeight" :columns="columns1" :data="tableData"></Table>
</template>
<script>
    import types from '@/types'

    export default {
        props: {
            tableHeight: types.PropsNumber(),
            tableData: types.PropsArray(),
        },
        mixins: [],
        mounted() {
            this.$nextTick(() => {
                document.querySelector('.ivu-table th').style.paddingLeft = '0.4rem'
            })
        },
        data() {
            return {
                columns1: [
                    {
                        title: '名称',
                        key: 'name',
                        align: 'left',
                        minWidth: 180,
                        render: (h, params) => {
                            let d = params.row.name
                            return h('span', {style: {'paddingLeft': '0.4rem', 'display': 'inline-block'}}, d)
                        }
                    },
                    {
                        title: '缩写',
                        key: 'abbreviation',
                        minWidth: 80,
                        align: 'center',
                    },
                    {
                        title: '检查结果',
                        key: 'value',
                        minWidth: 150,
                        align: 'left',
                        render: (h, param) => {
                            return h('span', {style: {textAlign: 'center'}}, [param.row.value, h('Icon', {
                                props: {type: param.row.value < param.row.refvalue.split('-')[0] ? 'ios-arrow-round-down' : param.row.value > param.row.refvalue.split('-')[1] ? 'ios-arrow-round-up' : ''}
                            })])
                        }
                    },
                    {
                        title: '参考值',
                        key: 'refvalue',
                        align: 'center',
                        minWidth: 120,
                    },
                    {
                        title: '单位',
                        key: 'units',
                        align: 'center',
                        minWidth: 170,
                        render: (h, param) => {
                            return h('span', {
                                domProps: {
                                    innerHTML: param.row.units
                                },
                            })
                        }
                    },
                    // {
                    //     title: '费用（元）',
                    //     key: 'cost',
                    //     align: 'center',
                    // },
                ],
            }
        }
    }
</script>
<style lang="less" scoped>
    /deep/ .ivu-table th, /deep/ .ivu-table td {
        font-size: 0.32rem;
    }
</style>


