<template>
  <div class="verify-container">
    <h2 class="page-title">身份验证</h2>

    <div class="verify-actions">
      <el-button
        v-if="!verify.connected"
        type="primary"
        :icon="VideoPlay"
        @click="startVerify"
      >
        开始验证
      </el-button>
      <el-button
        v-else
        type="danger"
        :icon="VideoPause"
        @click="stopVerify"
      >
        停止验证
      </el-button>
      <el-tag
        :type="verify.connected ? 'success' : 'info'"
        class="status-tag"
      >
        {{ verify.connected ? '已连接' : '未连接' }}
      </el-tag>
    </div>

    <el-row :gutter="20" class="verify-content">
      <el-col :xs="24" :lg="14">
        <el-card shadow="never">
          <template #header>
            <span>实时视频</span>
          </template>
          <VideoPreview :src="verify.frameUrl" />
        </el-card>
      </el-col>
      <el-col :xs="24" :lg="10">
        <el-card shadow="never">
          <template #header>
            <span>比对结果</span>
          </template>
          <VerifyResult :result="verify.result" />
        </el-card>
      </el-col>
    </el-row>

    <div v-if="verify.statusMessage" class="status-bar">
      <el-icon><InfoFilled /></el-icon>
      <span>{{ verify.statusMessage }}</span>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount } from 'vue'
import { VideoPlay, VideoPause, InfoFilled } from '@element-plus/icons-vue'
import { useVerifyStore } from '../stores/verify'
import VideoPreview from '../components/VideoPreview.vue'
import VerifyResult from '../components/VerifyResult.vue'

const verify = useVerifyStore()

function getWsUrl() {
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:'
  return `${proto}//${location.host}/ws/verify`
}

function startVerify() {
  verify.reset()
  verify.connect(getWsUrl())
}

function stopVerify() {
  verify.close()
}

onBeforeUnmount(() => {
  verify.close()
})
</script>

<style scoped>
.verify-container {
  padding: 4px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 20px;
  font-weight: 600;
  color: #1d2129;
}

.verify-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.verify-content {
  margin-bottom: 16px;
}

.status-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #f4f4f5;
  border-radius: 6px;
  color: #606266;
  font-size: 13px;
}
</style>
