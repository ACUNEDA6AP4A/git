<template>
  <view class="page-memory" :class="{ 'page-memory--dark': isDark }">
    <NavBar title="回忆">
      <template #left>
        <view class="nav-btn" @tap="goBack">
          <text class="nav-icon">‹</text>
        </view>
      </template>
    </NavBar>

    <scroll-view class="mem-scroll" scroll-y>
      <view class="page-content">
        <view class="memory-section">
          <view class="section-header">
            <text class="section-icon">📅</text>
            <text class="section-title">往年今日</text>
          </view>
          <view class="memory-card">
            <view v-if="pastTodayList.length === 0" class="empty-hint">今年之前，没有在同月同日记录的动态</view>
            <view v-else>
              <view
                v-for="d in pastTodayList"
                :key="d.id"
                class="mem-item"
                @tap="openDetail(d.id)"
              >
                <text class="mem-year">{{ yearOf(d.createdAt) }}年</text>
                <text class="mem-snippet">{{ snippet(d) }}</text>
              </view>
            </view>
          </view>
        </view>

        <view class="memory-section">
          <view class="section-header">
            <text class="section-icon">✨</text>
            <text class="section-title">珍贵时刻</text>
          </view>
          <view class="memory-card">
            <view v-if="preciousList.length === 0" class="empty-hint">在动态详情中标记为珍贵后，会出现在这里</view>
            <view v-else>
              <view
                v-for="d in preciousList"
                :key="d.id"
                class="mem-item"
                @tap="openDetail(d.id)"
              >
                <text class="mem-date">{{ formatDate(d.createdAt) }}</text>
                <text class="mem-snippet">{{ snippet(d) }}</text>
              </view>
            </view>
          </view>
        </view>

        <view class="memory-section">
          <view class="section-header">
            <text class="section-icon">📊</text>
            <text class="section-title">月度回顾</text>
            <text class="section-sub">{{ lastMonthLabel }}</text>
          </view>
          <view class="memory-card">
            <view v-if="lastMonthList.length === 0" class="empty-hint">上个月还没有动态</view>
            <view v-else class="month-review">
              <view class="stat-row">
                <text class="stat-num">{{ lastMonthList.length }}</text>
                <text class="stat-label">条记录</text>
              </view>
              <view
                v-for="d in lastMonthList.slice(0, 8)"
                :key="d.id"
                class="mem-item mem-item--compact"
                @tap="openDetail(d.id)"
              >
                <text class="mem-date">{{ shortDate(d.createdAt) }}</text>
                <text class="mem-snippet">{{ snippet(d) }}</text>
              </view>
            </view>
          </view>
        </view>
        <view class="mem-pad" />
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import NavBar from '../../components/layout/NavBar.vue'
import { useDynamicStore } from '../../stores/useDynamicStore'
import { useSettingsStore } from '../../stores/useSettingsStore'
import type { Dynamic } from '../../types'

const dynamicStore = useDynamicStore()
const settingsStore = useSettingsStore()
const { sortedDynamics } = storeToRefs(dynamicStore)
const { effectiveIsDark: isDark } = storeToRefs(settingsStore)

const goBack = () => {
  uni.navigateBack()
}

const now = new Date()
const todayMonth = now.getMonth()
const todayDate = now.getDate()
const thisYear = now.getFullYear()

const pastTodayList = computed(() => {
  return sortedDynamics.value.filter((d) => {
    const t = new Date(d.createdAt)
    return t.getMonth() === todayMonth && t.getDate() === todayDate && t.getFullYear() < thisYear
  })
})

const preciousList = computed(() => {
  return sortedDynamics.value.filter((d) => d.isPrecious)
})

const lastMonthAnchor = (() => {
  const d = new Date()
  d.setDate(1)
  d.setMonth(d.getMonth() - 1)
  return { y: d.getFullYear(), m: d.getMonth() }
})()

const lastMonthLabel = computed(() => `${lastMonthAnchor.y}年${lastMonthAnchor.m + 1}月`)

const lastMonthList = computed(() => {
  return sortedDynamics.value.filter((d) => {
    const t = new Date(d.createdAt)
    return t.getFullYear() === lastMonthAnchor.y && t.getMonth() === lastMonthAnchor.m
  })
})

const yearOf = (ts: number) => new Date(ts).getFullYear()

const formatDate = (ts: number) => {
  const t = new Date(ts)
  return `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`
}

const shortDate = (ts: number) => {
  const t = new Date(ts)
  return `${t.getMonth() + 1}/${t.getDate()}`
}

const snippet = (d: Dynamic) => {
  const c = (d.content || '').trim()
  if (c) return c.length > 48 ? `${c.slice(0, 48)}…` : c
  if (d.images?.length) return '[图片]'
  return '[无文字]'
}

const openDetail = (id: string) => {
  uni.navigateTo({ url: `/pages/detail/index?id=${encodeURIComponent(id)}` })
}
</script>

<style lang="scss" scoped>
.page-memory {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;

  &--dark {
    background-color: #121212;
    .section-title,
    .stat-num {
      color: #f0f0f0;
    }
    .section-sub,
    .stat-label {
      color: #9e9e9e;
    }
    .memory-card {
      background: rgba(40, 40, 44, 0.95);
      border-color: rgba(255, 255, 255, 0.08);
    }
    .empty-hint,
    .mem-snippet {
      color: #b0b0b0;
    }
    .mem-item {
      border-color: rgba(255, 255, 255, 0.08);
    }
    .mem-year,
    .mem-date {
      color: #8b9dc3;
    }
  }
}

.mem-scroll {
  flex: 1;
  min-height: 0;
}

.nav-btn {
  padding: 8px;
  .nav-icon {
    font-size: 24px;
    color: #636e72;
  }
}

.page-content {
  padding: 16px;
}

.memory-section {
  margin-bottom: 22px;
}

.section-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  flex-wrap: wrap;
  gap: 6px;

  .section-icon {
    font-size: 20px;
    margin-right: 6px;
  }

  .section-title {
    font-size: 16px;
    font-weight: 600;
    color: #2d3436;
  }

  .section-sub {
    font-size: 12px;
    color: #8b9dc3;
    margin-left: auto;
  }
}

.memory-card {
  background: rgba(255, 255, 255, 0.92);
  border-radius: 16px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  padding: 14px 14px 8px;
  min-height: 80px;
}

.empty-hint {
  font-size: 14px;
  color: #b2bec3;
  text-align: center;
  padding: 20px 8px;
}

.mem-item {
  padding: 10px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 4px;

  &--compact {
    padding: 8px 0;
  }
}

.mem-year,
.mem-date {
  font-size: 12px;
  color: #8b9dc3;
  font-weight: 600;
}

.mem-snippet {
  font-size: 14px;
  color: #2d3436;
  line-height: 1.45;
}

.month-review {
  .stat-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 8px;
    padding-bottom: 8px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  }
  .stat-num {
    font-size: 28px;
    font-weight: 700;
    color: #8b9dc3;
  }
  .stat-label {
    font-size: 14px;
    color: #636e72;
  }
}

.mem-pad {
  height: 40px;
}
</style>
