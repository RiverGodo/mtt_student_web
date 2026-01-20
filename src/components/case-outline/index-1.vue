<template>
    <div style="position: relative">
        <div id="mountNode" class="mountNode"></div>
        <div ref="case_prompt" class="case-prompt">
            <div v-for="(item, index) in contentList" :key="index">
                <div v-if="item.title == '注'" class="case-prompt-content">
                    <div class="case-prompt-content-box">
                        <img class="case-prompt-content-img" :src="key_explain" alt="">
                        <div class="case-prompt-content-title">要点说明</div>
                    </div>
                    <div class="case-prompt-content-message">
                        <div class="case-prompt-content-message-box webkit-box">
                            <span class="case-prompt-content-message-title">文字说明：</span><span class="case-prompt-content-message-font">{{item.explain.text}}</span>
                        </div>
                        <div class="case-prompt-content-message-box">
                            <span>图片说明：</span><span class="case-prompt-content-message-hint">{{item.explain.imgList.length}}</span><span class="case-prompt-content-message-font">张</span>
                        </div>
                        <div class="case-prompt-content-message-box">
                            <span>音频说明：</span><span class="case-prompt-content-message-hint">{{item.explain.audioList.length}}</span><span class="case-prompt-content-message-font">张</span>
                        </div>
                        <div class="case-prompt-content-message-box">
                            <span>视频说明：</span><span class="case-prompt-content-message-hint">{{item.explain.videoList.length}}</span><span class="case-prompt-content-message-font">张</span>
                        </div>
                    </div>
                </div>
                <div v-if="item.title == '题'" class="case-prompt-content">
                    <div class="case-prompt-content-box">
                        <img class="case-prompt-content-img" :src="add_content" alt="">
                        <div class="case-prompt-content-title">添加内容</div>
                    </div>
                    <div class="case-prompt-content-message" v-for="(item1, index1) in item.content.content" :key="index1">{{typeName[item.content.type]}}: {{typeContent(item.content.type, item1)}}</div>
                </div>
            </div>
            <div style="display: flex;justify-content: center; margin-bottom: 24px;">
                <Button type="primary" @click="checkPrompt">查看详情</Button>
            </div>
        </div>
        <Modal v-model="case_modal" :footer-hide="true" :title="nodeTitle" class="case-modal" width="700" @on-cancel="explainCancel">
            <div class="case-modal-content">
                <div class="case-modal-left">
                    <div @click="exchangeType('prompt')" class="case-modal-left-title" :style="{'background': tabsTypeColor('prompt')}">要点说明</div>
                    <div @click="exchangeType('message')" class="case-modal-left-title" :style="{'background': tabsTypeColor('message')}">添加内容</div>
                </div>
                <div class="case-modal-right">
                    <div v-if="tabsType == 'prompt'" style="min-height: 380px">
                        <div  v-for="(item, index) in contentList" :key="index">
                            <div v-if="item.title == '注'">
                                <div class="explainBox">
                                    <div class="explainBox-title">文字说明：</div>
                                    <div style="position: relative">
                                        <Input :disabled="explainState != '保存'" v-model="item.explain.text" style="width: 420px;" type="textarea" :autosize="{minRows: 4, maxRows: 4}" :maxlength="500" placeholder="请输入文字说明"/>
                                        <div style="position: absolute; right: 0;">{{item.explain.text.length}}/500</div>
                                    </div>
                                </div>
                                <div class="explainBox" v-if="item.explain.imgList.length || explainState == '保存'">
                                    <div class="explainBox-title">图片说明：</div>
                                    <div class="explain-image" >
                                        <div v-for="(item1 ,index1) in item.explain.imgList" :key="index1" class="explain-image-box">
                                            <img class="explain-image-img" :src="item1.url" alt="">
                                            <div v-if="explainState == '保存'" class="explain-image-icon" @click="deleteList(item.explain.imgList, index1)"><Icon type="md-close" color="#fff" size="12"/></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="explainBox" v-if="item.explain.audioList.length || explainState == '保存'">
                                    <div class="explainBox-title">音频说明：</div>
                                    <div class="explain-image">
                                        <audio ref="audio" :src="audioUrl"></audio>
                                        <div v-for="(item1 ,index1) in item.explain.audioList" :key="index1" class="explain-image-box">
                                            <img style="height: 36px;margin-right: 10px;" :src="audioIsPlay == index1 ? audioPause : audioPlay" alt="" @click="handleAudioPlay(item1, index1)">
                                            <div v-if="explainState == '保存'" class="explain-image-icon" @click="deleteList(item.explain.audioList, index1)"><Icon type="md-close" color="#fff" size="12"/></div>
                                        </div>
                                    </div>
                                </div>
                                <div class="explainBox" v-if="item.explain.videoList.length || explainState == '保存'">
                                    <div class="explainBox-title">视频说明：</div>
                                    <div class="explain-image">
                                        <div v-for="(item1 ,index1) in item.explain.videoList" :key="index1" class="explain-image-box">
                                            <video ref="video" :src="item1.url" style="height: 100px; margin-right: 10px;" controls></video>
                                            <div v-if="explainState == '保存'" class="explain-image-icon" @click="deleteList(item.explain.videoList, index1)"><Icon type="md-close" color="#fff" size="12"/></div>
                                        </div>
                                    </div>
                                </div>
                                <div style="display: flex;justify-content: center">
<!--                                    <Button type="primary" style="width: 120px;margin: 20px 0;" @click="explainBtn">{{explainState}}</Button>-->
                                </div>
                            </div>
                            <div v-else-if="item.title == '题' && contentList.length == 1">
                                <div>暂无内容</div>
                                <div style="display: flex;justify-content: center">
<!--                                    <Button type="primary" style="width: 120px;margin: 20px 0;" @click="addExplainBtn">编辑</Button>-->
                                </div>
                            </div>
                        </div>
                        <div v-if="!contentList.length">
                            <div>暂无内容</div>
                            <div style="display: flex;justify-content: center">
<!--                                <Button type="primary" style="width: 120px;margin: 20px 0;" @click="addExplainBtn">编辑</Button>-->
                            </div>
                        </div>
                    </div>
                    <div v-else style="min-height: 380px">
                        <div  v-for="(item, index) in contentList" :key="index">
                            <div v-if="item.title == '题'" class="case-modal-right-box">
                                <div class="case-modal-right-model"  v-for="(item1, index1) in item.content.content" :key="index1">
                                    <span  class="support-title">{{typeName[item.content.type]}}:</span>
                                    <span v-if="item.content.type == 'talk'">{{item1.question + item1.answer}}</span>
                                    <span v-if="item.content.type == 'physical'">
                                            <span>{{item1.first_name + (item1.second_id ? ('>' + item1.second_name) : null) + '>' + item1.third_name}}</span>
                                            <div v-for="(item2, index2) in item1.medias" :key="index2" style="display: flex">
                                                <img style="width: 100px;" v-if="item1.result_media_type == 'Picture'" :src="item2.result_media_url" alt="">
                                                <video style="width: 100px;" v-if="item1.result_media_type == 'Video'" :src="item2.result_media_url"></video>
                                                <audio style="width: 100px;" v-if="item1.result_media_type == 'Audio'" :src="item2.result_media_url"></audio>
                                            </div>
                                        </span>
                                    <span v-if="item.content.type == 'assist'">
                                            <span>{{item1.first_name + (item1.second_id ? ('>' + item1.second_name) : '') + '>' + item1.third_name}}</span>
                                            <div v-if="item1.type == 'ExaminationReport'">
                                                <tables :column="columns2" :table-data="item1.content"/>
                                            </div>
                                            <div v-else-if="item1.type == 'ImageData'" style="height: 580px;overflow: hidden">
                                                <iframe :frameborder="0" class="case-ifram" v-if="data_type == 'ImageData'"
                                                        :src="officeappsUrl + item1.content[0].report"></iframe>
                                            </div>
                                        </span>
                                    <Button type="primary" :class="'case-btn' + item1.item_type" @click="unfoldContent(item1)">{{contentName[item1.item_type]}}</Button>
                                    <div v-if="item1.unfold">
                                        <div v-if="item1.support_diagnose" style="margin-bottom: 10px;">
                                            <span class="support-title">支持诊断：</span>
                                            <span class="support-content">{{item1.support_diagnose}}</span>
                                        </div>
                                        <div v-if="item1.no_support_diagnose">
                                            <span class="support-title">排除诊断</span>
                                            <span class="support-content">{{item1.no_support_diagnose}}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    </div>
</template>

<script>
    import G6 from '@antv/g6'
    import key_explain from '../../assets/images/case/keyExplain.png'
    import add_content from '../../assets/images/case/addContent.png'
    import tables from '../tables'
    import types from '@/types'

    export default {
        components: {tables},
        props: {
            caseInfo: types.PropsObject(null),
        },
        data() {
            return {
                key_explain, add_content,
                graph: null,
                data: {
                    nodes: [{
                        id: '1', label: '新建病症', all_label: '新建病症', x: 600, y: 20,
                        anchorPoints: [[0.5, 0], [0.5, 1]], init: true, degree: 2, size: [120, 40]
                    }],
                },
                json_data: '{"nodes":[{"id":"1","label":"木马","all_label":"木马","groupId":"none","x":286,"y":36,"anchorPoints":[[0.5,0],[0.5,1]],"init":true,"degree":"3","size":[80,40],"shape":"rect","fill":"#fff","may_open":false},{"id":"g51576826575092","anchorPoints":[[0.5,0],[0.5,1]],"label":"111","x":84,"y":144,"shape":"rect","size":[80,40],"fill":"#ECF5FF","may_open":false,"all_label":"111","stroke":"#A1CDFF","list":[{"color":"#1963BA","title":"题","content":{"id":201,"code":"g51576826575092","element_name":"111","content":[{"element_id":201,"talk_id":90270,"question_index":112,"question":"以前得过淋病，尖锐湿疣之类的疾病吗？","answer":"没有","talk_group":"个人史","item_type":1,"count":1,"support_diagnose":"色素沉着,水肿,多发性神经病综合征","no_support_diagnose":null},{"element_id":201,"talk_id":90415,"question_index":257,"question":"原来得过淋病，尖锐湿疣之类的疾病吗？","answer":"没有","talk_group":"个人史","item_type":1,"count":1,"support_diagnose":"色素沉着,水肿,多发性神经病综合征","no_support_diagnose":null},{"element_id":201,"talk_id":90465,"question_index":307,"question":"发病前有没有接触以前没有接触过的东西，吃的、穿的、用的之类，环境有没有装修、花粉、令你不适的气味什么的（询问过敏原）？","answer":"没有接触这些。","talk_group":"个人史","item_type":1,"count":1,"support_diagnose":"色素沉着,水肿,多发性神经病综合征","no_support_diagnose":null}],"type":"talk"}},{"color":"#D45912","title":"注","explain":{"text":"123","imgList":[],"audioList":[],"videoList":[]}}]},{"id":"g61576826575479","anchorPoints":[[0.5,0],[0.5,1]],"label":"222","x":286,"y":144,"shape":"rect","size":[80,40],"fill":"#DFF5F7","may_open":false,"all_label":"222","stroke":"#60CFD7","list":[{"color":"#1963BA","title":"题","content":{"id":202,"code":"g61576826575479","element_name":"222","content":[{"element_id":202,"result_id":20343,"tool_region_id":1,"result_text":"36.6℃","result_media_type":"None","first_id":1,"first_name":"生命体征","second_id":2,"second_name":"T","third_id":1,"third_name":"口腔法","count":0,"support_diagnose":null,"no_support_diagnose":null,"medias":[{"media_id":null,"result_media_url":null}]}],"type":"physical"}}]},{"id":"g71576826576390","anchorPoints":[[0.5,0],[0.5,1]],"label":"333","x":488,"y":144,"shape":"rect","size":[80,40],"fill":"#FFF2DE","may_open":false,"all_label":"333","stroke":"#FFC058","list":[{"color":"#1963BA","title":"题","content":{"id":203,"code":"g71576826576390","element_name":"333","content":[{"element_id":203,"result_id":59871,"item_id":19,"type":"ExaminationReport","first_id":2,"first_name":"生化检查","second_id":null,"second_name":"null","third_id":19,"third_name":"微量元素","count":0,"support_diagnose":null,"no_support_diagnose":null,"content":[{"list_id":null,"name":null,"abbreviation":null,"value":null,"refvalue":null,"units":null},{"list_id":null,"name":null,"abbreviation":null,"value":null,"refvalue":null,"units":null},{"list_id":null,"name":null,"abbreviation":null,"value":null,"refvalue":null,"units":null}]}],"type":"assist"}}]},{"id":"g81576826582823","anchorPoints":[[0.5,0],[0.5,1]],"label":"啊啊啊啊","x":286,"y":252,"shape":"rect","size":[104,40],"fill":"#F9E6DB","may_open":false,"stroke":"#E08049","all_label":"啊啊啊啊"},{"id":"g11576831325459","anchorPoints":[[0.5,0],[0.5,1]],"label":"abc","x":488,"y":252,"newNode":true,"shape":"rect","size":[80,40],"fill":"#fff","may_open":false,"all_label":"abc","list":[{"color":"#D45912","title":"注","explain":{"text":"sadfasd","imgList":[{"url":"http://jhyl-static-file.oss-cn-hangzhou.aliyuncs.com/user_task/20191220164222.jpg"}],"audioList":[],"videoList":[]}}]},{"id":"g11576832052806","anchorPoints":[[0.5,0],[0.5,1]],"label":"问诊","x":-116,"y":144,"newNode":true,"shape":"rect","size":[80,40],"fill":"#ECF5FF","may_open":false,"all_label":"问诊","stroke":"#A1CDFF"}],"edges":[{"source":"1","target":"g51576826575092","shape":"cubic","style":{"stroke":"#ABB7C5","endArrow":"custom-arrow","controlPoints":[0.1,0.9],"lineWidth":1},"startPoint":{"x":286,"y":56.35,"index":1,"anchorIndex":1},"endPoint":{"x":84,"y":123.65,"index":0,"anchorIndex":0}},{"source":"1","target":"g61576826575479","shape":"cubic","style":{"stroke":"#ABB7C5","endArrow":"custom-arrow","controlPoints":[0.1,0.9],"lineWidth":1},"startPoint":{"x":286,"y":56.35,"index":1,"anchorIndex":1},"endPoint":{"x":286,"y":123.65,"index":0,"anchorIndex":0}},{"source":"1","target":"g71576826576390","shape":"cubic","style":{"stroke":"#ABB7C5","endArrow":"custom-arrow","controlPoints":[0.1,0.9],"lineWidth":1},"startPoint":{"x":286,"y":56.35,"index":1,"anchorIndex":1},"endPoint":{"x":488,"y":123.65,"index":0,"anchorIndex":0}},{"source":"g61576826575479","target":"g81576826582823","shape":"cubic","style":{"stroke":"#ABB7C5","endArrow":"custom-arrow","controlPoints":[0.1,0.9],"lineWidth":1},"startPoint":{"x":286,"y":164.35,"index":1,"anchorIndex":1},"endPoint":{"x":286,"y":231.65,"index":0,"anchorIndex":0}},{"source":"g71576826576390","target":"g11576831325459","shape":"cubic","style":{"stroke":"#ABB7C5","endArrow":"custom-arrow","controlPoints":[0.1,0.9]},"startPoint":{"x":488,"y":164.35,"index":1,"anchorIndex":1},"endPoint":{"x":488,"y":231.65,"index":0,"anchorIndex":0}},{"source":"1","target":"g11576832052806","shape":"cubic","style":{"stroke":"#ABB7C5","endArrow":"custom-arrow","controlPoints":[0.1,0.9]},"startPoint":{"x":286,"y":56.35,"index":1,"anchorIndex":1},"endPoint":{"x":-116,"y":123.65,"index":0,"anchorIndex":0}}],"groups":[{"id":"group2"},{"id":"group1"}]}',
                contentList: [],
                explainState: '',
                case_modal: false,
                nodeTitle: '',
                typeName: {
                    talk: '问诊',
                    physical: '体格检查',
                    assist: '辅助检查',
                },
                tabsType: 'prompt',
                contentName: {
                    1: '诊断依据',
                    2: '干扰项',
                    3: '减分项'
                }
            }
        },
        watch: {
            caseInfo(val) {
                this.graph.read(this.caseInfo.case_outline ? JSON.parse(this.caseInfo.case_outline.outline) : {})
                this.graph.render()
            }
        },
        computed: {
            canvas_width() {
                return document.querySelector('#mountNode').offsetWidth
            },
            canvas_height() {
                return document.querySelector('#mountNode').offsetHeight
            },
        },
        methods: {
            typeContent(type, item) {
                switch (type) {
                    case 'talk':
                        return item.question
                        break
                    case 'physical':
                        return item.third_name
                        break
                    case 'assist':
                        return item.third_name
                        break
                }
            },
            checkPrompt() {
                this.case_modal = true
                this.explainState = '编辑'
                this.ev = this.explainEv
                this.$refs.case_prompt.style.display = 'none'
            },
            checkNodeColor(val, config) {
                val.getInEdges().forEach(item => {
                    item._cfg.model.style.stroke = config.color
                    item._cfg.model.style.lineWidth = config.lineWidth
                    let node = item.getSource()
                    if (node.getInEdges().length) this.checkNodeColor(node, config)
                })
                this.graph.refresh()
            },
            explainCancel() {
                if(this.$refs.audio && this.$refs.audio.pause) this.$refs.audio.pause()
                if(this.$refs.video) this.$refs.video.forEach((item) => {
                    item.pause()
                })
                this.contentList = []
            },
            exchangeType(type) {
                this.tabsType = type
            },
            tabsTypeColor(type) {
                return type == this.tabsType ? '#4098ff' : '#969EC5'
            },
            handleAudioPlay(item, index) {
                this.audioUrl = item.url
                if(this.audioIsPlay == index) {
                    this.audioIsPlay = null
                    if(this.$refs.audio) this.$refs.audio.pause()
                }else {
                    this.audioIsPlay = index
                    setTimeout(() => {if(this.$refs.audio) this.$refs.audio.play()},100)
                }
            },
            unfoldContent(item) {
                item.unfold = !item.unfold
                this.$forceUpdate()
            },
            initGraph() {
                //注册边
                G6.registerEdge('cubic', {
                    draw(cfg, group) {
                        const startPoint = cfg.startPoint;
                        const endPoint = cfg.endPoint;
                        const distance = {
                            x: startPoint.x == endPoint.x ? 0 : startPoint.x > endPoint.x ? -10 : 10,
                            y: startPoint.y == endPoint.y ? 0 : startPoint.y > endPoint.y ? -10 : 10
                        }
                        const shape = group.addShape('path', {
                            attrs: {
                                // stroke: '#ABB7C5',
                                stroke: cfg.style.stroke,
                                color: '#722ed1',
                                source: startPoint,
                                target: endPoint,
                                endArrow: {
                                    path: 'M 4,0 L -4,-4 L -4,4 Z',
                                    d: 4
                                },
                                path: [
                                    ['M', startPoint.x, startPoint.y],
                                    // ['C', 0 * (endPoint.x - startPoint.x) + startPoint.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y, 1 * (endPoint.x - startPoint.x) + startPoint.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y, endPoint.x, endPoint.y],
                                    // ['S', 0.7 * (endPoint.x - startPoint.x) + startPoint.x, 0.7 * (endPoint.y - startPoint.y) + startPoint.y, endPoint.x, endPoint.y],
                                    ['L', startPoint.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y - 10],
                                    ['Q', startPoint.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y , startPoint.x + distance.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y],
                                    ['L', endPoint.x - distance.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y],
                                    ['Q', endPoint.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y , endPoint.x, 0.5 * (endPoint.y - startPoint.y) + startPoint.y + 10],
                                    ['L', endPoint.x, endPoint.y]
                                ],
                                lineWidth: cfg.style.lineWidth
                            }
                        });
                        return shape;
                    }
                })
                //注册节点
                G6.registerNode('rect', {
                    draw(cfg, group) {
                        const size = cfg.size || [40, 40];
                        const width = size[0];
                        const height = size[1];
                        const rect = group.addShape('rect', {
                            attrs: {
                                x: -width / 2,
                                y: -height / 2,
                                stroke: cfg.stroke || '#ABB7C5',
                                width: width,
                                height: height,
                                fill: cfg.fill,
                                radius: 5,
                                lineWidth: 0.7,
                                // size: [100, 50],
                                // fill: '#f00'
                            }
                        })
                        group.addShape('text', {
                            attrs: {
                                x: 0, // 居中
                                y: 0,
                                textAlign: 'center',
                                textBaseline: 'middle',
                                text: cfg.label,
                                fill: cfg.label == '添加内容' ? '#ABB7C5' : '#000',
                                fontSize: 16
                            }
                        })
                        if (cfg.init) {
                            group.addShape('rect', {
                                attrs: {
                                    x: -width / 2 + 1,
                                    y: -height / 2,
                                    width: 5,
                                    height: height,
                                    fill: cfg.degree == 1 ? '#7ED321' : cfg.degree == 2 ? '#4098ff' : '#FD6C1E',
                                    stroke: cfg.degree == 1 ? '#7ED321' : cfg.degree == 2 ? '#4098ff' : '#FD6C1E',
                                    radius: [5, 0, 0, 5],
                                }
                            })
                        }
                        if (cfg.case_type) {
                            group.addShape('rect', {
                                attrs: {
                                    x: -width / 2 + 1,
                                    y: -height / 2,
                                    width: 5,
                                    height: height,
                                    fill: cfg.case_type,
                                    stroke: cfg.case_type,
                                    radius: [5, 0, 0, 5],
                                }
                            })
                        }
                        if (cfg.list) {
                            if (cfg.list) {
                                cfg.list.forEach((item, index) => {
                                    let color = item.name == 'inquiry' ? '#80B2EC' : item.name == 'physical' ? '#52C9D1' : '#F6B242'
                                    const circle1 = group.addShape('circle', {
                                        attrs: {
                                            x: cfg.list.length == 1 ? 0 : -16 + index * 32,
                                            y: -24,
                                            r: 10,
                                            stroke: item.color,
                                            fill: item.color,
                                        }
                                    });
                                    const text = group.addShape('text', {
                                        attrs: {
                                            x: cfg.list.length == 1 ? 0 : -16 + index * 32,
                                            y: -18,
                                            textAlign: 'center',
                                            text: item.title,
                                            fill: '#fff',
                                            labelCfg: {
                                                position: "left: 100",
                                                style: {color: '#f00'}
                                            }
                                        },
                                    });
                                })
                            }
                        }
                        if(!cfg.case_result &&  cfg.may_open) {
                            const circle1 = group.addShape('circle', {
                                attrs: {
                                    x: 0,
                                    y: 20,
                                    r: 7.5,
                                    stroke: '#4098ff',
                                    fill: '#4098ff',
                                    stateStyles: {
                                        hover: {
                                            stroke: '#f00',
                                            fill: '#f00'
                                        },
                                    }
                                }
                            });
                            const text = group.addShape('text', {
                                attrs: {
                                    x: 0,
                                    y: 18,
                                    textAlign: 'center',
                                    text: '+',
                                    fill: '#fff',
                                    fontSize: 18,
                                    textBaseline: 'middle',
                                },
                            });
                        }
                        return rect;
                    },
                });
                this.graph =  new G6.Graph({
                    container: 'mountNode',
                    width: this.canvas_width,
                    height: this.canvas_height,
                    defaultNode: {
                        shape: 'rect',
                        size: [120, 40],
                        fill: '#fff'
                    },
                    defaultEdge: {
                        shape: 'cubic',
                        style: {
                            stroke: '#ABB7C5',
                        },
                    },
                    modes: {
                        default: ['click-select',  'drag-canvas', 'activate-relations',],
                        addNode: ['click-add-node', 'click-select', 'drag-canvas', 'activate-relations'],
                        addEdge: ['click-add-edge', 'click-select', 'drag-canvas', 'activate-relations'],
                    },
                    groupType: 'rect',
                })
                this.graph.read(this.caseInfo.case_outline ? JSON.parse(this.caseInfo.case_outline.outline) : {})
                this.graph.render()


                //全局点击事件
                this.graph.on('click', ev => {
                    // this.$refs.case_menu.style.display = 'none'
                    // this.$refs.case_select.style.display = 'none'
                    this.$refs.case_prompt.style.display = 'none'
                    this.is_init = false
                })

                //鼠标进入事件
                this.graph.on('node:mouseenter', ev => {
                    if (ev.item && ev.item._cfg.model.stroke == "#E08049") {
                        this.checkNodeColor(ev.item, {color: '#bb91fe', lineWidth: 3})
                    }
                    if(ev.item && ev.item._cfg.model.list && ev.item._cfg.model.list.length) {
                        const point = this.graph.getCanvasByPoint(ev.item._cfg.model.x + ev.item._cfg.model.size[0] / 4, ev.item._cfg.model.y + ev.item._cfg.model.size[1] / 4);
                        this.$refs.case_prompt.style.display = 'inline-block'
                        this.$refs.case_prompt.style.top = point.y + 'px'
                        this.$refs.case_prompt.style.left = point.x  + 'px'
                        this.contentList = ev.item._cfg.model.list || []
                        this.nodeTitle = ev.item._cfg.model.all_label || ev.item._cfg.model.label
                        if(ev.item._cfg.model.list && ev.item._cfg.model.list.length) this.explain = ev.item._cfg.model.list[0].explain
                        this.explainEv = ev
                    }
                })

                //鼠标移出事件
                this.graph.on('node:mouseleave', ev => {
                    if (ev.item && this.caseTypeName != 'check' && !this.signColor) {
                        ev.item._cfg.model.may_open = false
                        this.graph.refresh()
                    }
                    if (ev.item && ev.item._cfg.model.stroke) {
                        this.checkNodeColor(ev.item, {color: '#ABB7C5', lineWidth: 1})
                    }
                    // this.$refs.case_content.style.display = 'none'
                    this.$refs.case_prompt.style.display = 'none'
                })

                this.graph.on('mouseleave', ev => {
                    if(this.signColor) {
                        setTimeout(() => {document.querySelector('#mountNode').children[0].style.cursor = this.signColor.cursor}, 1)
                    }
                })
            },
        },
        mounted() {
            this.initGraph()
        }
    }
</script>

<style scoped lang="less">
    .mountNode{
        /*height: 100%;*/
        height: 500px;
        position: relative;
    }
    .case-prompt{
        display: none;
        position: absolute;
        width: 300px;
        z-index: 1;
        top: 300px;
        font-size: 16px !important;
        background-color: #fff;
        box-shadow: 0 2px 10px 0 rgba(0,0,0,0.10);
        border-radius: 2px;
        padding: 20px;

        .case-prompt-content{
            margin-bottom: 34px;

            .case-prompt-content-box{
                display: flex;
                align-items: center;
                border-bottom: 1px solid #F0F0F7;
                padding-bottom: 8px;
                margin-bottom: 13px;
            }
            .case-prompt-content-img{
                width: 18px;
                height: 18px;
            }
            .case-prompt-content-title{
                margin-left: 8px;
            }
            .case-prompt-content-message{
                font-family: PingFangSC-Medium;
                font-size: 14px;
                color: #474C63 !important;
                letter-spacing: 0;
                line-height: 24px;
                text-align: left;
                margin-bottom: 8px;
            }
            .webkit-box{
                text-overflow: ellipsis;
                display: -webkit-box;
                -webkit-line-clamp: 3;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }
            .case-prompt-content-message-box{
                margin-bottom: 10px;
            }
            .case-prompt-content-message-title{
                width: 300px;
            }
            .case-prompt-content-message-font{
                color: #63688b;
            }
            .case-prompt-content-message-hint{
                color: #D45912;
                margin-right: 8px;
            }
        }
    }
    .case-modal{
        /deep/ .ivu-modal-header{
            box-shadow: 0 2px 4px 0 rgba(0,0,0,0.10);
        }
        .case-modal-header{
            text-align: center;
            font-size: 16px;
            color: #474C63;
            font-family: PingFangSC-Medium;
        }
        /deep/ .ivu-modal-body{
            padding: 0;
        }
        .case-modal-content{
            display: flex;
            height: 540px;

            .case-modal-left{
                width: 140px;
                background: #F0F0F7;
                border-radius: 10px 0 0 10px;
                padding-top: 20px;

                .case-modal-left-title{
                    height: 43px;
                    display:flex;
                    justify-content: center;
                    align-items:center;
                    background: #969EC5;
                    color: #fff;
                    font-family: PingFangSC-Regular;
                    font-size: 16px;
                    cursor: pointer;
                }
            }
            .case-modal-right{
                width: 560px;
                padding: 30px;
                overflow-y: auto;

                .case-modal-right-box{
                    width: 100%;
                    /*border-bottom: 1px solid #F0F0F7;*/
                    /*padding-bottom: 20px;*/
                }
                .case-modal-right-model{
                    padding-bottom: 20px;
                    margin-bottom: 20px;
                    border-bottom: 1px solid #F0F0F7;

                    .support-title{
                        font-size: 14px;
                        color: #474C63;
                        margin-right: 10px;
                    }
                    .support-content{
                        font-size: 14px;
                        color: #686F92;
                    }
                }
                .case-btn{
                    height: 24px;
                    font-size: 12px !important;
                    margin: 10px 0;
                    background: rgba(64,152,255,0.15);
                    border: 1px solid #4098FF;
                    color: #4098FF;
                }
                .case-btn1{
                    font-size: 12px !important;
                    margin: 10px 0;
                    background: rgba(64,152,255,0.15);
                    border: 1px solid #4098FF;
                    color: #4098FF;
                }
                .case-btn2{
                    font-size: 12px !important;
                    margin: 10px 0;
                    background: rgba(147,151,173,0.15);
                    border: 1px solid #9397AD;
                    color: #474C63;
                }
                .case-btn3{
                    font-size: 12px !important;
                    margin: 10px 0;
                    background: rgba(245,72,2,0.15);
                    border: 1px solid #F54802;
                    color: #F54802;
                }
                /deep/ .ivu-btn{
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
            }
        }
    }

</style>
