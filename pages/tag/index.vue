<template>
  <view class="page-tag">
    <NavBar title="标签管理">
      <template #left>
        <view class="nav-btn" @tap="goBack">
          <text class="nav-icon">‹</text>
        </view>
      </template>
      <template #right>
        <view class="nav-btn" @tap="showAddTag">
          <text class="nav-icon">+</text>
        </view>
      </template>
    </NavBar>

    <view class="page-content">
      <view class="tag-list" v-if="tags.length > 0">
        <view class="tag-item" v-for="tag in tags" :key="tag.id">
          <view class="tag-info">
            <view class="tag-color" :style="{ backgroundColor: tag.color }"></view>
            <text class="tag-name">{{ tag.name }}</text>
            <text class="tag-count">{{ tag.count }}</text>
          </view>
          <view class="tag-actions">
            <text class="action-btn" @tap="editTag(tag)">编辑</text>
            <text class="action-btn action-btn--danger" @tap="deleteTag(tag.id)">删除</text>
          </view>
        </view>
      </view>

      <view class="empty-state" v-else>
        <view class="empty-icon">🏷️</view>
        <view class="empty-title">暂无标签</view>
        <view class="empty-desc">点击右上角 + 添加你的第一个标签</view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '../../components/layout/NavBar.vue'
import type { Tag } from '../../types'

const tags = ref<Tag[]>([])

const goBack = () => {
  uni.navigateBack()
}

const showAddTag = () => {
  uni.showToast({
    title: '添加标签功能开发中',
    icon: 'none'
  })
}

const editTag = (tag: Tag) => {
  uni.showToast({
    title: '编辑标签功能开发中',
    icon: 'none'
  })
}

const deleteTag = (id: string) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这个标签吗？',
    success: (res) => {
      if (res.confirm) {
        const index = tags.value.findIndex(t => t.id === id)
        if (index !== -1) {
          tags.value.splice(index, 1)
        }
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-tag {
  min-height: 100vh;
  background-color: #F8F9FA;

  .nav-btn {
    padding: 8px;

    .nav-icon {
      font-size: 20px;
      color: #636E72;
    }
  }

  .page-content {
    padding: 16px;
  }

  .tag-list {
    .tag-item {
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
      padding: 16px;
      margin-bottom: 12px;

      .tag-info {
        display: flex;
        align-items: center;
        margin-bottom: 12px;

        .tag-color {
          width: 12px;
          height: 12px;
          border-radius: 6px;
          margin-right: 10px;
        }

        .tag-name {
          font-size: 15px;
          color: #2D3436;
          flex: 1;
        }

        .tag-count {
          font-size: 13px;
          color: #636E72;
        }
      }

      .tag-actions {
        display: flex;
        gap: 16px;

        .action-btn {
          font-size: 13px;
          color: #8B9DC3;

          &--danger {
            color: #FF6B6B;
          }
        }
      }
    }
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 100px;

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
