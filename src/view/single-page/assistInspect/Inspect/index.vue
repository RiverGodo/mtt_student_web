<template>
    <Modal class="basis-modal" :styles="{'top':'9.8%'}" v-model="modalShow" width="700" @on-cancel="close">
        <h2 class="quasi-modal-title basis-modal-title">{{cases}}</h2>
        <div class="inspect-title">{{checkItem.name}}</div>
        <div class="inspect-content">
            <div v-for="(item,index) in checkList" :key="index" v-if="item" @click="check(item)"
                 class="inspect-modal-checkbox-item"
                 :style="{backgroundColor: (item.checked && !item.isWait) ? 'rgba(0, 0, 0, .3)' : '#fff'}">
                <Checkbox class="basis-moal-Checkbox inspect-content-Checkbox" v-model="item.checked"
                          :disabled="item.disabled && !item.isWait" label=""></Checkbox>
                <Icon :size="24" color="#5399f7" class="check-inspect-icon" type="md-checkmark" v-if="item.checked"/>
                <span class="basis-moal-Checkbox-text">{{item.name}}</span>
                <span v-if="item.checked && !item.isWait" class="basis-moal-Checkbox-hint">已检查</span>
                <div class="basis-moal-Checkbox-icon-right">{{item.cost}}元</div>
            </div>
        </div>
        <div slot="footer">
            <div class="basis-footer">
                <Button class="basis-add-btn" @click="add" type="primary" size="large">添加</Button>
            </div>
        </div>
    </Modal>
</template>
<script>
    import './index.css'
    import '../../Interrogation/QuasiDiagnosis/AddBasis/index.css'
    import types from '@/types'

    export default {
        props: {
            show: {...types.PropsBoolean()},
            checkItem: {...types.PropsObject()},
            inspectData: {...types.PropsArray()},
            noCheckData: {...types.PropsArray()},
        },
        data() {
            return {
                cases: '检查项选择',
                modalShow: false,
                checkList: []
            }
        },
        watch: {
            show(_new) {
                this.modalShow = _new
            },
            //通过已选检查项与处理查询检查选项的状态
            inspectData(_new) {
                if (_new && _new.length) {
                    let checkData = [];
                    if (localStorage.getItem('getCheckList')) checkData = JSON.parse(localStorage.getItem('getCheckList'))
                    let basis = this.noCheckData;
                    basis.map(item => {
                        item.isWait = true
                    })
                    _new.map((it) => {
                        it.disabled = false
                        it.checked = false
                        it.isWait = false
                    })
                    for (let j = 0; j < _new.length; j++) {
                        if (basis && basis.length) {
                            for (let i = 0; i < basis.length; i++) {
                                if (_new[j].id === basis[i].id) _new[j] = basis[i];
                            }
                        }
                        if (checkData && checkData.length > 0) {
                            for (let k = 0; k < checkData.length; k++) {
                                if (_new[j].id === checkData[k].item_id) {
                                    _new[j].checked = true;
                                    _new[j].disabled = true;
                                }
                            }
                        }
                    }
                }
                this.checkList = _new
                console.log(_new, '_new_new');
            }
        },
        methods: {
            // Checkbox 选中状态
            check(item) {
                let checkData = this.checkList
                checkData.map((it, k) => {
                    if (it.id === item.id) {
                        if (!it.disabled) {
                            it.checked = !it.checked;
                            it.isWait = !it.isWait
                        }
                    }
                })
                this.$forceUpdate()
            },
            // 添加检查项 checked控制选中状态
            add() {
                let checkboxTrueList = []
                let count = 1
                let arr = []
                this.checkList.map((it) => {
                    if (it.checked) {
                        if (!it.disabled) {
                            count++;
                            arr.push(it.id)
                            it.disabled = true
                            checkboxTrueList.push(it)
                        }
                    }
                })
                if (checkboxTrueList.length > 0) {
                    this.close()
                    this.$emit('add-inspect', checkboxTrueList)
                } else this.$Message.warning('请勾选');
            },
            close() {
                this.modalShow = false;
                this.$emit('close', false)
            },
        },
        mounted() {
            this.checkList = this.inspectData;
            this.checkList.map((it) => {
                it.disabled = false,
                    it.checked = false
            })
            this.show = this.modalShow
        }
    }
</script>
