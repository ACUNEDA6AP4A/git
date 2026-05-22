<template>
  <view class="page-index">
    <NavBar title="Life">
      <template #right>
        <view class="nav-right" @tap="goToSearch">
          <text class="nav-icon">🔍</text>
        </view>
      </template>
    </NavBar>

    <view class="page-content">
      <view class="empty-state" v-if="true">
        <view class="empty-icon">✨</view>
        <view class="empty-title">开始记录生活</view>
        <view class="empty-desc">点击下方按钮，发布你的第一条动态</view>
      </view>
    </view>

    <view class="publish-btn" @tap="goToPublish">
      <text class="publish-icon">+</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import NavBar from '../../components/layout/NavBar.vue'

const goToSearch = () => {
  uni.navigateTo({
    url: '/pages/search/index'
  })
}

const goToPublish = () => {
  uni.navigateTo({
    url: '/pages/publish/index'
  })
}
</script>

<style lang="scss" scoped>
.page-index {
  min-height: 100vh;
  background-color: #F8F9FA;
  padding-bottom: 80px;

  .nav-right {
    padding: 8px;

    .nav-icon {
      font-size: 20px;
    }
  }

  .page-content {
    padding: 16px;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 120px;

    .empty-icon {
      font-size: 64px;
      margin-bottom: 24px;
    }

    .empty-title {
      font-size: 20px;
      font-weight: 600;
      color: #2D3436;
      margin-bottom: 12px;
    }

    .empty-desc {
      font-size: 14px;
      color: #636E72;
      text-align: center;
    }
  }

  .publish-btn {
    position: fixed;
    right: 24px;
    bottom: 100px;
    width: 56px;
    height: 56px;
    background: linear-gradient(135deg, #8B9DC3, #C3B1E1);
    border-radius: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 24px rgba(139, 157, 195, 0.4);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &:active {
      transform: scale(0.95);
    }

    .publish-icon {
      font-size: 28px;
      color: white;
      font-weight: 300;
    }
  }
}
</style>
