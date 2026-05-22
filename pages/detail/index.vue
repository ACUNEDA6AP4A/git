<template>
  <view class="page-detail">
    <NavBar title="动态详情">
      <template #left>
        <view class="nav-btn" @tap="goBack">
          <text class="nav-icon">‹</text>
        </view>
      </template>
      <template #right>
        <view class="nav-btn" @tap="showMoreActions">
          <text class="nav-icon">⋯</text>
        </view>
      </template>
    </NavBar>

    <view class="page-content">
      <view class="detail-card">
        <view class="card-header">
          <view class="mood-badge" v-if="mood">
            <text>{{ moodEmoji }}</text>
          </view>
          <view class="meta-info">
            <text class="time">{{ formatTime }}</text>
            <text class="separator" v-if="weather">·</text>
            <text class="weather" v-if="weather">{{ weatherLabel }}</text>
            <text class="separator" v-if="location">·</text>
            <text class="location" v-if="location">{{ location }}</text>
          </view>
        </view>

        <view class="card-content">
          <text class="content-text">{{ content || '暂无文字内容' }}</text>
        </view>

        <view class="card-images" v-if="images.length > 0">
          <image
            v-for="(img, index) in images"
            :key="index"
            class="card-image"
            :src="img"
            mode="aspectFill"
            @tap="previewImage(index)"
          />
        </view>

        <view class="card-tags" v-if="tags.length > 0">
          <view class="tag" v-for="tag in tags" :key="tag">
            <text># {{ tag }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import NavBar from '../../components/layout/NavBar.vue'
import type { MoodType, WeatherType } from '../../types'

const content = ref('')
const images = ref<string[]>([])
const mood = ref<MoodType | null>(null)
const weather = ref<WeatherType | null>(null)
const location = ref<string | null>(null)
const tags = ref<string[]>([])
const createdAt = ref(Date.now())

const moodEmoji = computed(() => {
  const emojis: Record<MoodType, string> = {
    happy: '😊', calm: '😌', sad: '😢', angry: '😠',
    fearful: '😨', surprised: '😲', expectant: '🤩', exhausted: '😫'
  }
  return mood.value ? emojis[mood.value] : ''
})

const weatherLabel = computed(() => {
  const labels: Record<WeatherType, string> = {
    sunny: '晴', cloudy: '多云', overcast: '阴', rainy: '雨',
    snowy: '雪', foggy: '雾', thunderstorm: '雷电'
  }
  return weather.value ? labels[weather.value] : ''
})

const formatTime = computed(() => {
  const date = new Date(createdAt.value)
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
})

const goBack = () => {
  uni.navigateBack()
}

const previewImage = (index: number) => {
  uni.previewImage({
    urls: images.value,
    current: index
  })
}

const showMoreActions = () => {
  uni.showActionSheet({
    itemList: ['编辑', '删除', '标记为珍贵'],
    success: (res) => {
      if (res.tapIndex === 1) {
        uni.showModal({
          title: '确认删除',
          content: '确定要删除这条动态吗？',
          success: (modalRes) => {
            if (modalRes.confirm) {
              uni.navigateBack()
            }
          }
        })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.page-detail {
  min-height: 100vh;
  background-color: #F8F9FA;

  .nav-btn {
    padding: 8px;

    .nav-icon {
      font-size: 22px;
      color: #636E72;
    }
  }

  .page-content {
    padding: 16px;
  }

  .detail-card {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    padding: 20px;

    .card-header {
      display: flex;
      align-items: center;
      margin-bottom: 16px;

      .mood-badge {
        font-size: 28px;
        margin-right: 12px;
      }

      .meta-info {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        font-size: 13px;
        color: #636E72;

        .separator {
          margin: 0 6px;
        }
      }
    }

    .card-content {
      margin-bottom: 16px;

      .content-text {
        font-size: 16px;
        color: #2D3436;
        line-height: 1.6;
      }
    }

    .card-images {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 16px;

      .card-image {
        aspect-ratio: 1;
        border-radius: 12px;
      }
    }

    .card-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;

      .tag {
        padding: 4px 12px;
        background: rgba(139, 157, 195, 0.15);
        border-radius: 12px;
        font-size: 13px;
        color: #8B9DC3;
      }
    }
  }
}
</style>
