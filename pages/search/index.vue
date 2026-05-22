<template>
  <view class="page-search">
    <NavBar title="搜索">
      <template #left>
        <view class="nav-btn" @tap="closeSearch">
          <text class="nav-icon">‹</text>
        </view>
      </template>
    </NavBar>

    <view class="search-bar">
      <view class="search-input-wrapper">
        <text class="search-icon">🔍</text>
        <input
          class="search-input"
          v-model="keyword"
          placeholder="搜索动态..."
          @confirm="handleSearch"
        />
        <view class="clear-btn" v-if="keyword" @tap="clearKeyword">✕</view>
      </view>
    </view>

    <view class="page-content">
      <view class="empty-state" v-if="!hasSearched">
        <view class="empty-icon">🔍</view>
        <view class="empty-title">搜索动态</view>
        <view class="empty-desc">输入关键词搜索你的生活记录</view>
      </view>

      <view class="empty-state" v-else-if="results.length === 0">
        <view class="empty-icon">😢</view>
        <view class="empty-title">没有找到</view>
        <view class="empty-desc">换个关键词试试吧</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '../../components/layout/NavBar.vue'

const keyword = ref('')
const hasSearched = ref(false)
const results = ref<any[]>([])

const closeSearch = () => {
  uni.navigateBack()
}

const clearKeyword = () => {
  keyword.value = ''
  hasSearched.value = false
  results.value = []
}

const handleSearch = () => {
  hasSearched.value = true
}
</script>

<style lang="scss" scoped>
.page-search {
  min-height: 100vh;
  background-color: #F8F9FA;

  .nav-btn {
    padding: 8px;

    .nav-icon {
      font-size: 24px;
      color: #636E72;
    }
  }

  .search-bar {
    padding: 0 16px 16px;

    .search-input-wrapper {
      display: flex;
      align-items: center;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
      padding: 12px 16px;

      .search-icon {
        font-size: 16px;
        margin-right: 8px;
      }

      .search-input {
        flex: 1;
        font-size: 15px;
        color: #2D3436;

        &::placeholder {
          color: #B2BEC3;
        }
      }

      .clear-btn {
        font-size: 14px;
        color: #B2BEC3;
        padding: 4px;
      }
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
    padding-top: 80px;

    .empty-icon {
      font-size: 64px;
      margin-bottom: 24px;
    }

    .empty-title {
      font-size: 18px;
      font-weight: 600;
      color: #2D3436;
      margin-bottom: 8px;
    }

    .empty-desc {
      font-size: 14px;
      color: #636E72;
      text-align: center;
    }
  }
}
</style>
