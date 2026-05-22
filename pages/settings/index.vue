<template>
  <view class="page-settings">
    <NavBar title="设置">
      <template #left>
        <view class="nav-btn" @tap="goBack">
          <text class="nav-icon">‹</text>
        </view>
      </template>
    </NavBar>

    <view class="page-content">
      <view class="section">
        <view class="section-title">外观</view>
        <view class="setting-item" @tap="toggleTheme">
          <view class="setting-left">
            <text class="setting-icon">🌙</text>
            <text class="setting-label">深色模式</text>
          </view>
          <view class="toggle" :class="{ 'toggle--active': isDark }">
            <view class="toggle-dot"></view>
          </view>
        </view>

        <view class="setting-item">
          <view class="setting-left">
            <text class="setting-icon">📱</text>
            <text class="setting-label">跟随系统</text>
          </view>
          <view class="toggle" :class="{ 'toggle--active': followSystem }" @tap="toggleFollowSystem">
            <view class="toggle-dot"></view>
          </view>
        </view>
      </view>

      <view class="section">
        <view class="section-title">数据</view>
        <view class="setting-item" @tap="exportData">
          <view class="setting-left">
            <text class="setting-icon">📤</text>
            <text class="setting-label">导出数据</text>
          </view>
          <text class="setting-arrow">›</text>
        </view>

        <view class="setting-item" @tap="importData">
          <view class="setting-left">
            <text class="setting-icon">📥</text>
            <text class="setting-label">导入数据</text>
          </view>
          <text class="setting-arrow">›</text>
        </view>

        <view class="setting-item setting-item--danger" @tap="clearData">
          <view class="setting-left">
            <text class="setting-icon">🗑️</text>
            <text class="setting-label">清空所有数据</text>
          </view>
          <text class="setting-arrow">›</text>
        </view>
      </view>

      <view class="section">
        <view class="section-title">关于</view>
        <view class="setting-item">
          <view class="setting-left">
            <text class="setting-icon">💜</text>
            <text class="setting-label">版本</text>
          </view>
          <text class="setting-value">1.0.0</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '../../components/layout/NavBar.vue'

const isDark = ref(false)
const followSystem = ref(false)

const goBack = () => {
  uni.navigateBack()
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  uni.showToast({
    title: isDark.value ? '已切换到深色模式' : '已切换到浅色模式',
    icon: 'none'
  })
}

const toggleFollowSystem = () => {
  followSystem.value = !followSystem.value
}

const exportData = () => {
  uni.showToast({
    title: '导出功能开发中',
    icon: 'none'
  })
}

const importData = () => {
  uni.showToast({
    title: '导入功能开发中',
    icon: 'none'
  })
}

const clearData = () => {
  uni.showModal({
    title: '警告',
    content: '确定要清空所有数据吗？此操作不可恢复！',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({
          title: '数据已清空',
          icon: 'success'
        })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-settings {
  min-height: 100vh;
  background-color: #F8F9FA;

  .nav-btn {
    padding: 8px;

    .nav-icon {
      font-size: 24px;
      color: #636E72;
    }
  }

  .page-content {
    padding: 16px;
  }

  .section {
    margin-bottom: 24px;

    .section-title {
      font-size: 13px;
      color: #636E72;
      padding: 8px 0;
      margin-bottom: 8px;
    }
  }

  .setting-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    margin-bottom: 8px;

    &:active {
      background: rgba(255, 255, 255, 0.6);
    }

    &--danger {
      .setting-label {
        color: #FF6B6B;
      }

      .setting-icon {
        opacity: 0.8;
      }
    }

    .setting-left {
      display: flex;
      align-items: center;

      .setting-icon {
        font-size: 20px;
        margin-right: 12px;
      }

      .setting-label {
        font-size: 15px;
        color: #2D3436;
      }
    }

    .setting-arrow {
      font-size: 18px;
      color: #C0C0C0;
    }

    .setting-value {
      font-size: 14px;
      color: #636E72;
    }
  }

  .toggle {
    width: 44px;
    height: 26px;
    background: #E0E0E0;
    border-radius: 13px;
    padding: 3px;
    transition: all 0.3s ease;

    &--active {
      background: #8B9DC3;

      .toggle-dot {
        transform: translateX(18px);
      }
    }

    .toggle-dot {
      width: 20px;
      height: 20px;
      background: white;
      border-radius: 10px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease;
    }
  }
}
</style>
