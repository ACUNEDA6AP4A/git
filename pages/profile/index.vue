<template>
  <view class="page-profile" :class="{ 'page-profile--dark': isDark }">
    <NavBar title="编辑资料">
      <template #left>
        <view class="nav-btn" @tap="goBack">
          <text class="nav-icon">‹</text>
        </view>
      </template>
    </NavBar>

    <view class="page-content">
      <view class="avatar-block" @tap="pickAvatar">
        <image v-if="user.avatar" class="avatar-img" :src="user.avatar" mode="aspectFill" />
        <view v-else class="avatar-placeholder">
          <text class="avatar-emoji">👤</text>
        </view>
        <text class="avatar-hint">点击更换头像</text>
      </view>

      <view class="field">
        <text class="field-label">昵称</text>
        <input
          class="field-input"
          v-model="nickname"
          maxlength="20"
          placeholder="输入昵称"
          placeholder-class="field-placeholder"
        />
      </view>

      <view class="field">
        <text class="field-label">个性签名</text>
        <textarea
          class="field-textarea"
          v-model="signature"
          maxlength="120"
          placeholder="一句话介绍自己"
          placeholder-class="field-placeholder"
        />
        <text class="field-count">{{ signature.length }}/120</text>
      </view>

      <view class="save-btn" @tap="save">
        <text class="save-text">保存</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import NavBar from '../../components/layout/NavBar.vue'
import { useUserStore } from '../../stores/useUserStore'
import { useSettingsStore } from '../../stores/useSettingsStore'
import { ensurePersistableImage } from '../../utils/imagePersist'

const userStore = useUserStore()
const settingsStore = useSettingsStore()
const { user } = storeToRefs(userStore)
const isDark = computed(() => settingsStore.effectiveIsDark)

const nickname = ref('')
const signature = ref('')

onMounted(() => {
  nickname.value = userStore.user.nickname
  signature.value = userStore.user.signature || ''
})

const goBack = () => {
  uni.navigateBack()
}

const pickAvatar = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: async (res) => {
      const raw = res.tempFilePaths[0]
      if (!raw) return
      const path = await ensurePersistableImage(raw)
      userStore.setAvatar(path)
      uni.showToast({ title: '头像已更新', icon: 'none' })
    },
    fail: () => {
      uni.showToast({ title: '无法选择图片，请检查相册/相机权限', icon: 'none' })
    }
  })
}

const save = () => {
  userStore.setNickname(nickname.value)
  userStore.setSignature(signature.value)
  uni.showToast({ title: '已保存', icon: 'success' })
  setTimeout(() => uni.navigateBack(), 600)
}
</script>

<style lang="scss" scoped>
.page-profile {
  min-height: 100vh;
  background-color: #f8f9fa;

  &--dark {
    background-color: #121212;

    .field-label,
    .avatar-hint {
      color: #9e9e9e;
    }

    .field-input,
    .field-textarea {
      color: #f5f5f5;
      background: rgba(255, 255, 255, 0.08);
    }
    .field-count {
      color: #666;
    }
  }

  .nav-btn {
    padding: 8px;

    .nav-icon {
      font-size: 24px;
      color: #636e72;
    }
  }

  .page-content {
    padding: 24px 16px;
  }

  .avatar-block {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 32px;
  }

  .avatar-img,
  .avatar-placeholder {
    width: 96px;
    height: 96px;
    border-radius: 48px;
  }

  .avatar-placeholder {
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #8b9dc3, #c3b1e1);

    .avatar-emoji {
      font-size: 48px;
    }
  }

  .avatar-img {
    background: #eee;
  }

  .avatar-hint {
    margin-top: 12px;
    font-size: 13px;
    color: #636e72;
  }

  .field {
    margin-bottom: 24px;
  }

  .field-label {
    display: block;
    font-size: 13px;
    color: #636e72;
    margin-bottom: 8px;
  }

  .field-input {
    width: 100%;
    height: 48px;
    padding: 0 16px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.06);
    font-size: 16px;
    color: #2d3436;
    box-sizing: border-box;
  }

  .field-textarea {
    width: 100%;
    min-height: 88px;
    padding: 12px 16px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid rgba(0, 0, 0, 0.06);
    font-size: 15px;
    color: #2d3436;
    box-sizing: border-box;
    line-height: 1.5;
  }

  .field-count {
    display: block;
    text-align: right;
    font-size: 11px;
    color: #b2bec3;
    margin-top: 4px;
  }

  .save-btn {
    height: 48px;
    border-radius: 24px;
    background: linear-gradient(135deg, #8b9dc3, #c3b1e1);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 8px;

    .save-text {
      color: #fff;
      font-size: 16px;
      font-weight: 500;
    }
  }
}
</style>
