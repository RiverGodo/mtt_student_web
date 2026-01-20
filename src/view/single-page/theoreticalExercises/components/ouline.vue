<template>
    <Modal v-model="modal2" footer-hide title="思维树" width="1000">
        <outlines ref="DiagnosisOutlines" :dragcanvas="true" style="height: 700px;width: 100%;"/>
    </Modal>
</template>

<script>
    import outlines from "_c/case-outline";
    export default {
        components: { outlines },
        data() {
            return {
                modal2:false
            }
        },
        methods: {
            showModals(line){
                this.modal2 = !this.modal2
                PostData('case/getCaseOutline', {case_id: parseInt(this.$route.query.case_id)}).then(res => {
                        if(res.res_code == 1) {
                            let adds = JSON.parse(res.data.outline)
                            adds.nodes.forEach(element => {
                                if (element.fill) {
                                    element.fill = ''
                                }
                                if (element.color) {
                                    element.color = '#333333'
                                }
                                if (element.stroke) {
                                    element.stroke = ''
                                }
                            });
                            let parentdata = JSON.parse(line)
                            for (let i = 0; i < adds.nodes.length; i++) {
                                for (let p = 0; p < parentdata.length; p++) {
                                    if (parentdata[p].child_shape_id) {
                                        if (adds.nodes[i].children && adds.nodes[i].children.length) {
                                            for (let d = 0; d < adds.nodes[i].children.length; d++) {
                                                if (adds.nodes[i].children[d].parent_node_id == parentdata[p].id && adds.nodes[i].children[d].child_shape_id == parentdata[p].child_shape_id) {
                                                    adds.nodes[i].children[d].color = "#ffffff"
                                                    adds.nodes[i].children[d].fill = "#D05F00"
                                                    adds.nodes[i].children[d].stock = "#D05F00"
                                                    this.selects = true
                                                }
                                            }
                                        }
                                    } else {
                                        if (adds.nodes[i].id == parentdata[p].id) {
                                            adds.nodes[i].color = "#ffffff"
                                            adds.nodes[i].fill = "#D05F00"
                                            adds.nodes[i].stock = "#D05F00"
                                            this.selects = true
                                        }
                                    }
                                }
                            }
                            this.$refs.DiagnosisOutlines.data = adds
                            this.$refs.DiagnosisOutlines.graph.read(adds)
                            this.$refs.DiagnosisOutlines.updateCanvasSize()
                        }
                    })
            }
        },
    }
</script>

<style lang="less" scoped>
    
</style>