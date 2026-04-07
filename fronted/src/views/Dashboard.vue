<template>
  <div class="dashboard-container" v-loading="loading">
    <h2 class="page-title">仪表盘</h2>

    <el-row :gutter="16" class="stat-row">
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" style="background: #e6f7ff">
            <el-icon :size="28" color="#1890ff"><Camera /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">今日验证次数</div>
            <div class="stat-value">{{ stats.totalToday ?? '--' }}</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" style="background: #f6ffed">
            <el-icon :size="28" color="#52c41a"><CircleCheck /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">今日成功率</div>
            <div class="stat-value">{{ successRate }}</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" style="background: #fff7e6">
            <el-icon :size="28" color="#fa8c16"><User /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">用户总数</div>
            <div class="stat-value">{{ stats.userCount ?? '--' }}</div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12" :lg="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-icon" :style="{ background: systemStatusBg }">
            <el-icon :size="28" :color="systemStatusColor"><Monitor /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">系统状态</div>
            <div class="stat-value">{{ systemStatusText }}</div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Camera, CircleCheck, User, Monitor } from '@element-plus/icons-vue'
import { getAuditStats } from '../api/audit'
import { getSystemStatus } from '../api/system'

const loading = ref(false)
const stats = ref({})
const systemStatus = ref(null)

const successRate = computed(() => {
  const { totalToday, successToday } = stats.value
  if (totalToday == null || totalToday === 0) return '--'
  return ((successToday / totalToday) * 100).toFixed(1) + '%'
})

const systemStatusText = computed(() => {
  if (!systemStatus.value) return '--'
  return systemStatus.value.status === 'ok' ? '正常' : '异常'
})

const systemStatusColor = computed(() =>
  systemStatus.value?.status === 'ok' ? '#52c41a' : '#ff4d4f',
)

const systemStatusBg = computed(() =>
  systemStatus.value?.status === 'ok' ? '#f6ffed' : '#fff2f0',
)

onMounted(async () => {
  loading.value = true
  try {
    const [statsRes, statusRes] = await Promise.allSettled([
      getAuditStats(),
      getSystemStatus(),
    ])
    if (statsRes.status === 'fulfilled') stats.value = statsRes.value.data
    if (statusRes.status === 'fulfilled') systemStatus.value = statusRes.value.data
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.dashboard-container {
  padding: 4px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 20px;
  font-weight: 600;
  color: #1d2129;
}

.stat-row {
  margin-bottom: 16px;
}

.stat-row :deep(.el-col) {
  margin-bottom: 16px;
}

.stat-card :deep(.el-card__body) {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-label {
  font-size: 13px;
  color: #86909c;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1d2129;
}
</style>
