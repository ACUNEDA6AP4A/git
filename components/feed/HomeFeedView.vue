<template>
  <view class="hfv" :class="{ 'hfv--dark': isDark }">
    <view v-if="sortedDynamics.length === 0" class="hfv-empty">
      <view class="empty-icon">✨</view>
      <view class="empty-title">开始记录生活</view>
      <view class="empty-desc">点击下方按钮，发布你的第一条动态</view>
    </view>

    <view v-else class="hfv-body">
      <scroll-view
        class="hfv-scroll"
        scroll-y
        :scroll-into-view="scrollIntoView"
        scroll-with-animation
      >
        <view
          v-for="item in sortedDynamics"
          :key="item.id"
          :id="'feed-card-' + item.id"
          class="moments-card"
          @tap="openDetail(item.id)"
        >
          <image
            v-if="user.avatar"
            class="moments-avatar"
            :src="user.avatar"
            mode="aspectFill"
          />
          <view v-else class="moments-avatar moments-avatar--ph">
            <text>👤</text>
          </view>
          <view class="moments-main">
            <view class="moments-name-row">
              <text class="moments-name">{{ user.nickname }}</text>
              <text class="moments-time">{{ formatCardTime(item.createdAt) }}</text>
            </view>
            <text v-if="item.content" class="moments-text">{{ item.content }}</text>
            <view v-if="item.tags?.length" class="moments-tags">
              <text v-for="(tg, ti) in item.tags" :key="ti" class="moments-tag">#{{ tg }}</text>
            </view>
            <view v-if="item.images.length > 0" class="moments-images" :class="'moments-images--' + Math.min(item.images.length, 9)">
              <image
                v-for="(img, i) in item.images.slice(0, 9)"
                :key="i"
                class="moments-img"
                :src="img"
                mode="aspectFill"
                @tap.stop="preview(item.images, i)"
              />
            </view>
            <view v-if="locationLine(item)" class="moments-loc">
              <text>📍 {{ locationLine(item) }}</text>
            </view>

            <view
              v-if="commentsPreview(item).length"
              class="moments-cmt-box"
              @tap.stop="openDetail(item.id)"
            >
              <view
                v-for="c in commentsPreview(item)"
                :key="c.id"
                class="moments-cmt-line"
              >
                <text class="moments-cmt-name">{{ c.authorName }}</text>
                <text v-if="c.replyToAuthorName" class="moments-cmt-reply">
                  回复 {{ c.replyToAuthorName }}：
                </text>
                <text class="moments-cmt-text">{{ c.content }}</text>
              </view>
            </view>
          </view>
        </view>
        <view class="hfv-scroll-pad" />
      </scroll-view>

      <view class="hfv-time-fab" @tap.stop="openTimelinePopup">
        <text class="hfv-time-fab-icon">📅</text>
      </view>
    </view>

    <view v-if="showTimelinePopup" class="tl-mask" @tap="closeTimelinePopup">
      <view class="tl-panel" :class="{ 'tl-panel--dark': isDark }" @tap.stop>
        <view class="tl-panel-head">
          <text class="tl-panel-title">时间轴</text>
          <text class="tl-panel-close" @tap="closeTimelinePopup">✕</text>
        </view>
        <scroll-view scroll-x class="tl-years" :show-scrollbar="false">
          <view class="tl-years-inner">
            <text
              v-for="y in timelineYears"
              :key="y"
              class="tl-year"
              :class="{ 'tl-year--on': y === selectedYear }"
              @tap="selectedYear = y"
            >{{ y }}年</text>
          </view>
        </scroll-view>
        <view class="tl-months">
          <view
            v-for="m in 12"
            :key="m"
            class="tl-month"
            :class="{ 'tl-month--muted': !hasMonthLogs(m), 'tl-month--on': hasMonthLogs(m) }"
            @tap="jumpToMonth(m)"
          >
            <text>{{ m }}月</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useDynamicStore } from '../../stores/useDynamicStore'
import { useSettingsStore } from '../../stores/useSettingsStore'
import { useUserStore } from '../../stores/useUserStore'
import type { Dynamic, DynamicComment } from '../../types'

const dynamicStore = useDynamicStore()
const settingsStore = useSettingsStore()
const userStore = useUserStore()
const { sortedDynamics } = storeToRefs(dynamicStore)
const { user } = storeToRefs(userStore)
const { effectiveIsDark: isDark } = storeToRefs(settingsStore)

const scrollIntoView = ref('')
const showTimelinePopup = ref(false)
const selectedYear = ref(new Date().getFullYear())

const timelineYears = computed(() => {
  const set = new Set<number>()
  for (const it of sortedDynamics.value) {
    set.add(new Date(it.createdAt).getFullYear())
  }
  const arr = [...set].sort((a, b) => b - a)
  return arr.length ? arr : [new Date().getFullYear()]
})

const formatCardTime = (ts: number) => {
  const d = new Date(ts)
  return `${d.getMonth() + 1}月${d.getDate()}日 ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}

const locationLine = (item: Dynamic) => {
  const loc = item.location
  if (!loc) return ''
  return loc.name || loc.address || ''
}

const commentsPreview = (item: Dynamic): DynamicComment[] => {
  const list = [...(item.comments || [])].sort((a, b) => a.createdAt - b.createdAt)
  return list.slice(-4)
}

const openTimelinePopup = () => {
  const ys = timelineYears.value
  if (!ys.includes(selectedYear.value)) {
    selectedYear.value = ys[0]
  }
  showTimelinePopup.value = true
}

const closeTimelinePopup = () => {
  showTimelinePopup.value = false
}

const hasMonthLogs = (month: number) => {
  const y = selectedYear.value
  return sortedDynamics.value.some((d) => {
    const t = new Date(d.createdAt)
    return t.getFullYear() === y && t.getMonth() + 1 === month
  })
}

const jumpToMonth = (month: number) => {
  if (!hasMonthLogs(month)) {
    uni.showToast({ title: '该月暂无动态', icon: 'none' })
    return
  }
  const y = selectedYear.value
  const hit = sortedDynamics.value.find((d) => {
    const t = new Date(d.createdAt)
    return t.getFullYear() === y && t.getMonth() + 1 === month
  })
  if (hit) {
    scrollIntoView.value = 'feed-card-' + hit.id
    setTimeout(() => {
      scrollIntoView.value = ''
    }, 400)
  }
  closeTimelinePopup()
}

const openDetail = (id: string) => {
  uni.navigateTo({
    url: `/pages/detail/index?id=${encodeURIComponent(id)}`
  })
}

const preview = (urls: string[], index: number) => {
  uni.previewImage({ urls, current: index })
}
</script>

<style lang="scss" scoped>
.hfv {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;

  &--dark {
    .empty-title {
      color: #f5f5f5;
    }
    .empty-desc {
      color: #9e9e9e;
    }
    .moments-card {
      background: rgba(40, 40, 40, 0.88);
      border-color: rgba(255, 255, 255, 0.06);
    }
    .moments-name {
      color: #7b8fd1;
    }
    .moments-time,
    .moments-loc {
      color: #9e9e9e;
    }
    .moments-text {
      color: #f0f0f0;
    }
    .moments-tags .moments-tag {
      color: #a5b4e8;
    }
    .moments-cmt-box {
      background: rgba(0, 0, 0, 0.35);
      border-color: rgba(255, 255, 255, 0.08);
    }
    .moments-cmt-name {
      color: #8fa8e8;
    }
    .moments-cmt-text {
      color: #d0d0d0;
    }
    .moments-cmt-reply {
      color: #888;
    }
    .hfv-time-fab {
      background: rgba(50, 50, 56, 0.92);
      border-color: rgba(255, 255, 255, 0.12);
    }
  }
}

.hfv-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 24px 24px;

  .empty-icon {
    font-size: 56px;
    margin-bottom: 16px;
  }
  .empty-title {
    font-size: 18px;
    font-weight: 600;
    color: #2d3436;
    margin-bottom: 8px;
  }
  .empty-desc {
    font-size: 13px;
    color: #636e72;
    text-align: center;
  }
}

.hfv-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

.hfv-scroll {
  flex: 1;
  min-width: 0;
  height: 100%;
}

.hfv-scroll-pad {
  height: 24px;
}

.moments-card {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  padding: 14px 12px 14px 14px;
  margin: 0 0 10px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.moments-avatar {
  width: 44px;
  height: 44px;
  border-radius: 6px;
  margin-right: 10px;
  flex-shrink: 0;
  background: #e8e8e8;
}

.moments-avatar--ph {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}

.moments-main {
  flex: 1;
  min-width: 0;
}

.moments-name-row {
  display: flex;
  flex-direction: row;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
}

.moments-name {
  font-size: 16px;
  font-weight: 600;
  color: #576b95;
}

.moments-time {
  font-size: 12px;
  color: #b2b2b2;
  flex-shrink: 0;
}

.moments-text {
  font-size: 15px;
  color: #1a1a1a;
  line-height: 1.55;
  margin-bottom: 6px;
  word-break: break-word;
}

.moments-tags {
  margin-bottom: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.moments-tag {
  font-size: 12px;
  color: #8b9dc3;
}

.moments-images {
  display: grid;
  gap: 4px;
  margin-bottom: 6px;
  max-width: 220px;

  &--1 {
    grid-template-columns: 1fr;
  }
  &--2 {
    grid-template-columns: 1fr 1fr;
  }
  &--3,
  &--4,
  &--5,
  &--6,
  &--7,
  &--8,
  &--9 {
    grid-template-columns: repeat(3, 1fr);
  }
}

.moments-img {
  width: 100%;
  aspect-ratio: 1;
  border-radius: 4px;
  min-height: 72px;
}

.moments-loc {
  font-size: 12px;
  color: #576b95;
  margin-top: 2px;
}

.moments-cmt-box {
  margin-top: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  background: #f0f2f5;
  border: 1px solid rgba(0, 0, 0, 0.04);
}

.moments-cmt-line {
  font-size: 13px;
  line-height: 1.45;
  margin-bottom: 6px;
  word-break: break-word;
}

.moments-cmt-line:last-child {
  margin-bottom: 0;
}

.moments-cmt-name {
  font-weight: 600;
  color: #576b95;
  margin-right: 4px;
}

.moments-cmt-reply {
  font-size: 12px;
  color: #999;
}

.moments-cmt-text {
  color: #333;
}

.hfv-time-fab {
  position: absolute;
  right: 10px;
  bottom: 88px;
  width: 40px;
  height: 40px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(0, 0, 0, 0.06);
  z-index: 20;
}

.hfv-time-fab-icon {
  font-size: 18px;
}

.tl-mask {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 300;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.tl-panel {
  width: 100%;
  max-height: 52vh;
  background: #fff;
  border-radius: 16px 16px 0 0;
  padding: 12px 12px calc(16px + env(safe-area-inset-bottom));
  box-sizing: border-box;

  &--dark {
    background: #2a2a2e;
    .tl-panel-title {
      color: #eee;
    }
    .tl-year {
      color: #888;
    }
    .tl-year--on {
      color: #c3b1e1;
    }
    .tl-month {
      background: rgba(255, 255, 255, 0.06);
      color: #ccc;
    }
    .tl-month--muted {
      opacity: 0.35;
    }
    .tl-month--on {
      background: rgba(139, 157, 195, 0.35);
      color: #fff;
    }
  }
}

.tl-panel-head {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  padding: 0 4px;
}

.tl-panel-title {
  font-size: 16px;
  font-weight: 600;
  color: #2d3436;
}

.tl-panel-close {
  font-size: 18px;
  color: #999;
  padding: 4px 8px;
}

.tl-years {
  width: 100%;
  white-space: nowrap;
  margin-bottom: 14px;
}

.tl-years-inner {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 14px;
  padding: 4px 8px 8px;
}

.tl-year {
  font-size: 11px;
  color: #888;
  flex-shrink: 0;
  padding: 4px 2px;
}

.tl-year--on {
  color: #8b9dc3;
  font-weight: 700;
  font-size: 12px;
  border-bottom: 2px solid #8b9dc3;
}

.tl-months {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

.tl-month {
  width: 22%;
  max-width: 72px;
  aspect-ratio: 1;
  max-height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: #f5f6fa;
  font-size: 15px;
  font-weight: 600;
  color: #2d3436;
}

.tl-month--muted {
  opacity: 0.35;
}

.tl-month--on {
  background: linear-gradient(145deg, #e8eaf6, #f3e5f5);
  color: #5c6bc0;
}
</style>
