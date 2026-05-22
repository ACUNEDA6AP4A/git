<template>
  <view class="life-navbar" :class="{ 'life-navbar--dark': isDark }">
    <view class="life-navbar__status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    <view class="life-navbar__content">
      <view class="life-navbar__left">
        <slot name="left"></slot>
      </view>
      <view class="life-navbar__title">
        <slot name="title">
          <text class="life-navbar__title-text">{{ title }}</text>
        </slot>
      </view>
      <view class="life-navbar__right">
        <slot name="right"></slot>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

interface Props {
  title?: string
  showBack?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: 'Life',
  showBack: false
})

const statusBarHeight = ref(20)

const isDark = computed(() => {
  return false
})

uni.getSystemInfo({
  success: (res) => {
    statusBarHeight.value = res.statusBarHeight || 20
  }
})
</script>

<style lang="scss" scoped>
.life-navbar {
  &__status-bar {
    background: transparent;
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 44px;
    padding: 0 16px;
  }

  &__left,
  &__right {
    flex: 1;
    display: flex;
    align-items: center;
  }

  &__left {
    justify-content: flex-start;
  }

  &__right {
    justify-content: flex-end;
  }

  &__title {
    flex: 2;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__title-text {
    font-size: 18px;
    font-weight: 600;
    color: #2D3436;
  }

  &--dark {
    .life-navbar__title-text {
      color: #F5F5F5;
    }
  }
}
</style>
