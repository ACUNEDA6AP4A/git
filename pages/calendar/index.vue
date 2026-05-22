<template>
  <view class="page-calendar">
    <NavBar title="日历" />

    <view class="page-content">
      <view class="empty-state">
        <view class="empty-icon">📆</view>
        <view class="empty-title">日历</view>
        <view class="empty-desc">按日期回顾你的生活点滴</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import NavBar from '../../components/layout/NavBar.vue'
</script>

<style lang="scss" scoped>
.page-calendar {
  min-height: 100vh;
  background-color: #F8F9FA;
  padding-bottom: 80px;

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
}
</style>
