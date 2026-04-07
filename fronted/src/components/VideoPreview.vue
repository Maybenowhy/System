<template>
  <div class="video-preview">
    <img v-if="src" :src="src" alt="视频预览" class="preview-image" />
    <div v-else class="placeholder">
      <el-icon :size="48"><VideoCamera /></el-icon>
      <p>等待视频流...</p>
    </div>
  </div>
</template>

<script setup>
import { VideoCamera } from '@element-plus/icons-vue'

defineProps({
  src: {
    type: String,
    default: '',
  },
})
</script>

<style scoped>
.video-preview {
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.preview-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.placeholder {
  color: #999;
  text-align: center;
}
</style>
