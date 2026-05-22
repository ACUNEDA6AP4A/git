<template>
  <view class="page-publish">
    <NavBar title="发布">
      <template #left>
        <view class="nav-btn" @tap="closePublish">
          <text class="nav-icon">✕</text>
        </view>
      </template>
      <template #right>
        <view class="publish-btn" :class="{ 'publish-btn--disabled': !canPublish }" @tap="handlePublish">
          <text class="publish-text">发布</text>
        </view>
      </template>
    </NavBar>

    <view class="page-content">
      <view class="input-section">
        <textarea
          class="content-input"
          v-model="content"
          placeholder="记录这一刻..."
          :maxlength="2000"
        />
        <view class="word-count">{{ content.length }}/2000</view>
      </view>

      <view class="media-section">
        <view class="media-grid" v-if="images.length > 0">
          <view class="media-item" v-for="(img, index) in images" :key="index">
            <image class="media-image" :src="img" mode="aspectFill" />
            <view class="media-remove" @tap="removeImage(index)">✕</view>
          </view>
        </view>

        <view class="add-media" @tap="chooseImage" v-if="images.length < 9">
          <text class="add-icon">📷</text>
          <text class="add-text">添加图片</text>
        </view>
      </view>

      <view class="options-section">
        <view class="option-item" @tap="toggleMoodSelector">
          <text class="option-icon">{{ mood ? moodEmojis[mood] : '😊' }}</text>
          <text class="option-label">{{ mood ? moodLabels[mood] : '情绪' }}</text>
        </view>

        <view class="option-item" @tap="toggleWeatherSelector">
          <text class="option-icon">{{ weather ? weatherEmojis[weather] : '☀️' }}</text>
          <text class="option-label">{{ weather ? weatherLabels[weather] : '天气' }}</text>
        </view>

        <view class="option-item" @tap="chooseLocation">
          <text class="option-icon">📍</text>
          <text class="option-label">{{ location || '位置' }}</text>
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

const moodEmojis: Record<MoodType, string> = {
  happy: '😊',
  calm: '😌',
  sad: '😢',
  angry: '😠',
  fearful: '😨',
  surprised: '😲',
  expectant: '🤩',
  exhausted: '😫'
}

const moodLabels: Record<MoodType, string> = {
  happy: '喜悦',
  calm: '平静',
  sad: '忧伤',
  angry: '愤怒',
  fearful: '恐惧',
  surprised: '惊讶',
  expectant: '期待',
  exhausted: '疲惫'
}

const weatherEmojis: Record<WeatherType, string> = {
  sunny: '☀️',
  cloudy: '⛅',
  overcast: '☁️',
  rainy: '🌧️',
  snowy: '❄️',
  foggy: '🌫️',
  thunderstorm: '⛈️'
}

const weatherLabels: Record<WeatherType, string> = {
  sunny: '晴',
  cloudy: '多云',
  overcast: '阴',
  rainy: '雨',
  snowy: '雪',
  foggy: '雾',
  thunderstorm: '雷电'
}

const canPublish = computed(() => {
  return content.value.trim().length > 0 || images.value.length > 0
})

const closePublish = () => {
  uni.navigateBack()
}

const toggleMoodSelector = () => {
  const moods: MoodType[] = ['happy', 'calm', 'sad', 'angry', 'fearful', 'surprised', 'expectant', 'exhausted']
  const actionSheet = moods.map(m => ({
    title: `${moodEmojis[m]} ${moodLabels[m]}`
  }))
  actionSheet.push({ title: '取消' })

  uni.showActionSheet({
    itemList: actionSheet.map(item => item.title),
    success: (res) => {
      if (res.tapIndex < moods.length) {
        mood.value = moods[res.tapIndex]
      }
    }
  })
}

const toggleWeatherSelector = () => {
  const weathers: WeatherType[] = ['sunny', 'cloudy', 'overcast', 'rainy', 'snowy', 'foggy', 'thunderstorm']
  const actionSheet = weathers.map(w => ({
    title: `${weatherEmojis[w]} ${weatherLabels[w]}`
  }))
  actionSheet.push({ title: '取消' })

  uni.showActionSheet({
    itemList: actionSheet.map(item => item.title),
    success: (res) => {
      if (res.tapIndex < weathers.length) {
        weather.value = weathers[res.tapIndex]
      }
    }
  })
}

const chooseImage = () => {
  uni.chooseImage({
    count: 9 - images.value.length,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      images.value.push(...res.tempFilePaths)
    }
  })
}

const removeImage = (index: number) => {
  images.value.splice(index, 1)
}

const chooseLocation = () => {
  uni.chooseLocation({
    success: (res) => {
      location.value = res.name || res.address
    }
  })
}

const handlePublish = () => {
  if (!canPublish.value) return

  uni.showToast({
    title: '发布成功',
    icon: 'success'
  })

  setTimeout(() => {
    uni.navigateBack()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.page-publish {
  min-height: 100vh;
  background-color: #F8F9FA;

  .nav-btn {
    padding: 8px;

    .nav-icon {
      font-size: 18px;
      color: #636E72;
    }
  }

  .publish-btn {
    padding: 8px 16px;
    background: linear-gradient(135deg, #8B9DC3, #C3B1E1);
    border-radius: 20px;

    &--disabled {
      opacity: 0.5;
    }

    .publish-text {
      color: white;
      font-size: 14px;
      font-weight: 500;
    }
  }

  .page-content {
    padding: 16px;
  }

  .input-section {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    padding: 16px;
    margin-bottom: 16px;

    .content-input {
      width: 100%;
      min-height: 150px;
      font-size: 16px;
      color: #2D3436;
      line-height: 1.6;

      &::placeholder {
        color: #B2BEC3;
      }
    }

    .word-count {
      text-align: right;
      font-size: 12px;
      color: #B2BEC3;
      margin-top: 8px;
    }
  }

  .media-section {
    margin-bottom: 16px;

    .media-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }

    .media-item {
      position: relative;
      aspect-ratio: 1;
      border-radius: 12px;
      overflow: hidden;

      .media-image {
        width: 100%;
        height: 100%;
      }

      .media-remove {
        position: absolute;
        top: 4px;
        right: 4px;
        width: 20px;
        height: 20px;
        background: rgba(0, 0, 0, 0.5);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 12px;
      }
    }

    .add-media {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 16px;
      border: 1px dashed rgba(139, 157, 195, 0.3);

      .add-icon {
        font-size: 32px;
        margin-bottom: 8px;
      }

      .add-text {
        font-size: 13px;
        color: #636E72;
      }
    }
  }

  .options-section {
    display: flex;
    gap: 12px;

    .option-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 16px 8px;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);

      .option-icon {
        font-size: 24px;
        margin-bottom: 4px;
      }

      .option-label {
        font-size: 12px;
        color: #636E72;
      }
    }
  }
}
</style>
