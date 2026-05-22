<template>
  <view class="page-mine">
    <NavBar title="我的" />

    <view class="page-content">
      <view class="user-card">
        <view class="user-avatar">
          <text class="avatar-icon">👤</text>
        </view>
        <view class="user-info">
          <view class="user-name">开始使用</view>
          <view class="user-desc">点击设置，完善你的信息</view>
        </view>
      </view>

      <view class="menu-list">
        <view class="menu-item" @tap="goToSettings">
          <view class="menu-left">
            <text class="menu-icon">⚙️</text>
            <text class="menu-text">设置</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>

        <view class="menu-item" @tap="goToMemory">
          <view class="menu-left">
            <text class="menu-icon">✨</text>
            <text class="menu-text">回忆</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>

        <view class="menu-item" @tap="goToTags">
          <view class="menu-left">
            <text class="menu-icon">🏷️</text>
            <text class="menu-text">标签</text>
          </view>
          <text class="menu-arrow">›</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import NavBar from '../../components/layout/NavBar.vue'

const goToSettings = () => {
  uni.navigateTo({
    url: '/pages/settings/index'
  })
}

const goToMemory = () => {
  uni.navigateTo({
    url: '/pages/memory/index'
  })
}

const goToTags = () => {
  uni.navigateTo({
    url: '/pages/tag/index'
  })
}
</script>

<style lang="scss" scoped>
.page-mine {
  min-height: 100vh;
  background-color: #F8F9FA;
  padding-bottom: 80px;

  .page-content {
    padding: 16px;
  }

  .user-card {
    display: flex;
    align-items: center;
    padding: 24px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    margin-bottom: 24px;

    .user-avatar {
      width: 64px;
      height: 64px;
      background: linear-gradient(135deg, #8B9DC3, #C3B1E1);
      border-radius: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 16px;

      .avatar-icon {
        font-size: 32px;
      }
    }

    .user-info {
      .user-name {
        font-size: 18px;
        font-weight: 600;
        color: #2D3436;
        margin-bottom: 4px;
      }

      .user-desc {
        font-size: 13px;
        color: #636E72;
      }
    }
  }

  .menu-list {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    overflow: hidden;
  }

  .menu-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    transition: background-color 0.2s ease;

    &:active {
      background-color: rgba(0, 0, 0, 0.03);
    }

    &:not(:last-child) {
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    }

    .menu-left {
      display: flex;
      align-items: center;

      .menu-icon {
        font-size: 20px;
        margin-right: 12px;
      }

      .menu-text {
        font-size: 15px;
        color: #2D3436;
      }
    }

    .menu-arrow {
      font-size: 20px;
      color: #C0C0C0;
    }
  }
}
</style>
