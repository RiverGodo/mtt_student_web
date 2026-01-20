<template>
  <div class="casemain">
    <Modal v-model="showCase" footer-hide width="1100">
      <p slot="header" style="color:#333333;text-align:center;font-size: 16px;">
        <span>查看提纲</span>
      </p>
      <caseOutline ref="outline" :outlinesee="true" :dragcanvas="true" />
    </Modal>
  </div>
</template>

<script>
import caseOutline from "_c/case-outline";
import { postData } from "@/api/postData";
export default {
  name: "caseModal",
  components: { caseOutline },
  data() {
    return {
      showCase: false,
      headUrl:"exercise/getUserInfo"
    };
  },
  methods: {
    handleShowCase() {
      if (this.showCase) {
        this.showCase = !this.showCase;
      } else {
        this.practiceInit();
        this.showCase = !this.showCase;
      }
    },
    practiceInit() {
        // postData("/v1/exercise/getExerciseList",{page_num:1,page_size:1}).then(res => {
        //     console.log(res);
        // })
        // this.getCaseInfo("/v1/exercise/getExerciseInfo");
        postData("v1/case/getOutline",{case_id: +parseInt(this.$route.params.case_id)}).then(res => {
            console.log(res);
            if (res.res_code == 1) {
              this.caseInfo = res.data;
              if (res.data.outline) {
                let oulin_data = JSON.parse(res.data.outline);
                this.setData(res, oulin_data);
              }
            }
        })
    },
    // getCaseInfo(url, d) {
    //   // 获取节点相关信息
    //   let p1 = PostData("/v1/case/getElementShowState", {
    //     case_id: +parseInt(this.$route.params.case_id),
    //     case_diagnosis_id: parseInt(localStorage.getItem('CASEDIAID')),
    //   });
    //   let p2 = PostData("/v1/case/getIllnessShowState", {
    //     case_id: +parseInt(this.$route.params.case_id),
    //     case_diagnosis_id: parseInt(localStorage.getItem('CASEDIAID')),
    //   });

    //   Promise.all([p1, p2])
    //     .then((res) => {
    //       let p1_result = res[0].data;
    //       let p2_result = res[1].data;
    //       return Object.assign({}, p1_result, p2_result);
    //     })
    //     .then((res) => {
    //       let node_info_list = res;
    //       postData(url, d || { id: parseInt(localStorage.getItem('CASEDIAID')) }).then((res) => {
    //         if (res.res_code == 1) {
    //           this.caseInfo = res.data;
    //           if (res.data.case_outline) {
    //             let oulin_data = JSON.parse(res.data.case_outline.outline);
    //             this.setData(node_info_list, oulin_data);
    //           }
    //         }
    //       });
    //     });
    // },
    /**
     * data 节点标记数据
     * graph 原始提纲数据
     * 此处 设置 组合节点 每个 child_shape 的 element_or_illness_id element_type
     * 每个 child_shape 的 tag 的 element_or_illness_id element_type
     */
    setData(data, graph) {
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          let element = data[key];
          let filter = [];
          if (Array.isArray(element)) {
            element.forEach((child, child_idx) => {
              // 处理 illness
              if (child.illness_name && child.type) {
                filter.push(child);
              }
              // 处理 elements
              if (child.element_name && child.shwo_state) {
                filter.push(child);
              }
            });
            data[key] = filter;
          }
        }
      }
      graph.nodes.map((item) => {
        for (let i in data) {
          if (item.id == i) {
            console.log(i);
            if (item.children && item.children.length > 0) {
              item.children.forEach((child) => {
                child.right_state = -1;
                data[i].forEach((d) => {
                  if (child.child_shape_id == d.child_shape_id) {
                    child.element_type = d.type;
                    child.element_or_illness_id = d.id;
                    child.right_state = +d.right_state;
                    child.tags.push({
                      type: d.type,
                      label: d.element_name || d.illness_name,
                      files: [],
                      id: d.id,
                    });
                  }
                });
              });
            } else {
              data[i].forEach((d) => {
                if (d.parent_node_id === item.id) {
                  item.tags.push({
                    type: d.type,
                    label: item.label,
                    files: [],
                    id: d.id,
                  });
                }
              });
            }
          }
        }
      });

      this.$refs.outline.data = graph;
      this.$refs.outline.graph.read(graph);
      this.$refs.outline.updateCanvasSize();
    },
  },
};
</script>

<style lang="less" scoped></style>
