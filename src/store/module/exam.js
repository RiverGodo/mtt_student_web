export default {
    state: {
        exam_minute: 0,
        exam_second: 0
    },
    mutations: {
        SETTIME(state, it) {
            state.exam_minute = it.minute
        },
        OUCOUNTTIME(state) {
            setInterval(() => {
                if(state.exam_second > 0) state.exam_second --
                else {
                    state.exam_second = 60
                    state.exam_minute --
                }
            }, 1000)
        }
    }
}
