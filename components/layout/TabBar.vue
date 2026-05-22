<template>
  <view class="life-tabbar" :class="{ 'life-tabbar--dark': isDark }">
    <view class="life-tabbar__safe-area" :style="{ height: safeAreaBottom + 'px' }"></view>
    <view class="life-tabbar__content">
      <view
        v-for="item in tabs"
        :key="item.pagePath"
        class="life-tabbar__item"
        :class="{ 'life-tabbar__item--active': currentPath === item.pagePath }"
        @tap="switchTab(item)"
      >
        <view class="life-tabbar__icon">
          <text>{{ item.icon }}</text>
        </view>
        <view class="life-tabbar__text">{{ item.text }}</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

interface TabItem {
  pagePath: string
  text: string
  icon: string
}

const tabs: TabItem[] = [
  { pagePath: '/pages/index/index', text: '首页', icon: '🏠' },
  { pagePath: '/pages/timeline/index', text: '时间轴', icon: '📅' },
  { pagePath: '/pages/calendar/index', text: '日历', icon: '📆' },
  { pagePath: '/pages/mine/index', text: '我的', icon: '👤' }
]

const currentPath = ref('/pages/index/index')
const safeAreaBottom = ref(0)

const isDark = computed(() => {
  return false
})

onMounted(() => {
  const pages = getCurrentPages()
  if (pages.length > 0) {
    currentPath.value = pages[pages.length - 1].route || '/pages/index/index'
  }

  uni.getSystemInfo({
    success: (res) => {
      safeAreaBottom.value = res.safeAreaInsets?.bottom || 0
    }
  })
})

const switchTab = (item: TabItem) => {
  if (currentPath.value !== item.pagePath) {
    uni.switchTab({
      url: item.pagePath
    })
  }
}
</script>

<style lang="scss" scoped>
.life-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;

  &__safe-area {
    background: transparent;
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: space-around;
    height: 56px;
    background: rgba(255, 255, 255, 0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    padding-bottom: constant(safe-area-inset-bottom);
    padding-bottom: env(safe-area-inset-bottom);
  }

  &--dark {
    .life-tabbar__content {
      background: rgba(30, 30, 30, 0.85);
      border-top-color: rgba(255, 255, 255, 0.1);
    }

    .life-tabbar__text {
      color: #9E9E9E;
    }

    .life-tabbar__item--active .life-tabbar__text {
      color: #A5B4E8;
    }
  }

  &__item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex: 1;
    height: 100%;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &--active {
      .life-tabbar__icon {
        transform: scale(1.1);
      }
    }
  }

  &__icon {
    font-size: 24px;
    margin-bottom: 2px;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &__text {
    font-size: 10px;
    color: #636E72;
    transition: color 0.3s ease;
  }

  &__item--active &__text {
    color: #8B9DC3;
  }
}
</style>
