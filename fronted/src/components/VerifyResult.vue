<template>
  <div class="verify-result">
    <el-result
      v-if="result"
      :icon="result.success ? 'success' : 'error'"
      :title="result.success ? '验证通过' : '验证失败'"
      :sub-title="result.message || ''"
    />
    <div v-else class="empty-state">
      <p>暂无比对结果</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  result: {
    type: Object,
    default: null,
  },
})
</script>

<style scoped>
.verify-result {
  padding: 16px;
}
.empty-state {
  text-align: center;
  color: #999;
  padding: 32px 0;
}
</style>
