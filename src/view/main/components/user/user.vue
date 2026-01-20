<template>
  <div class="user-avator-dropdown">
    <Dropdown @on-click="handleClick">
      <img class="user-avator" v-if="user&&user.img_url" :src="user.img_url" alt="头像" />
        <span class="user-name">{{user.realname}}</span>
        <Icon class="user-logout" :size="12" type="md-arrow-dropdown"></Icon>
      <DropdownMenu class="user-dropdown-menu" slot="list">
        <DropdownItem class="down-item" name="person">个人中心</DropdownItem>
        <DropdownItem class="down-item" name="logout">退出登录</DropdownItem>
      </DropdownMenu>
    </Dropdown>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  name: 'User',
  computed:{
    user(){
      return this.$store.state.USER_INFO&&this.$store.state.USER_INFO
    }
  },
  methods: {
    ...mapActions(['handleLogOut']),
    // 下拉框操作
    handleClick (name) {
      switch (name) {
        case 'logout':
          this.handleLogOut().then(() => {
            this.$router.push({path:'/login'})
          })
          break
        case 'person':
          this.$router.push({name: 'personal-center'})
          break
      }
    }
  }
}
</script>
<style lang="less" scoped>
@import './user.less';
</style>

