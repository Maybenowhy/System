<template>
  <div class="audit-log-container">
    <h2 class="page-title">审计日志</h2>

    <el-card shadow="never">
      <div class="toolbar">
        <div class="filters">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="YYYY-MM-DD"
            style="width: 300px"
            @change="handleFilter"
          />
          <el-select
            v-model="actionType"
            placeholder="操作类型"
            clearable
            style="width: 160px"
            @change="handleFilter"
          >
            <el-option label="登录" value="login" />
            <el-option label="验证" value="verify" />
            <el-option label="用户管理" value="user_manage" />
          </el-select>
        </div>
      </div>

      <el-table :data="tableData" v-loading="loading" stripe style="width: 100%">
        <el-table-column prop="timestamp" label="时间" width="180" />
        <el-table-column prop="username" label="用户" width="140" />
        <el-table-column prop="action" label="操作类型" width="140">
          <template #default="{ row }">
            <el-tag size="small" :type="actionTagType(row.action)">
              {{ actionLabel(row.action) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="result" label="结果" width="100">
          <template #default="{ row }">
            <el-tag :type="row.result === 'success' ? 'success' : 'danger'" size="small">
              {{ row.result === 'success' ? '成功' : '失败' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="detail" label="详情" min-width="200" show-overflow-tooltip />
      </el-table>

      <div class="pagination-wrap">
        <el-pagination
          v-model:current-page="page"
          v-model:page-size="pageSize"
          :total="total"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          @size-change="fetchList"
          @current-change="fetchList"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { getAuditLogs } from '../api/audit'

const loading = ref(false)
const tableData = ref([])
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const dateRange = ref(null)
const actionType = ref('')

const ACTION_MAP = {
  login: '登录',
  verify: '验证',
  user_manage: '用户管理',
}

function actionLabel(action) {
  return ACTION_MAP[action] || action
}

function actionTagType(action) {
  const map = { login: '', verify: 'warning', user_manage: 'info' }
  return map[action] || ''
}

function handleFilter() {
  page.value = 1
  fetchList()
}

async function fetchList() {
  loading.value = true
  try {
    const params = {
      page: page.value,
      pageSize: pageSize.value,
    }
    if (dateRange.value?.length === 2) {
      params.startDate = dateRange.value[0]
      params.endDate = dateRange.value[1]
    }
    if (actionType.value) {
      params.action = actionType.value
    }

    const { data } = await getAuditLogs(params)
    tableData.value = data.items || data
    total.value = data.total ?? tableData.value.length
  } catch {
    ElMessage.error('获取审计日志失败')
  } finally {
    loading.value = false
  }
}

onMounted(fetchList)
</script>

<style scoped>
.audit-log-container {
  padding: 4px;
}

.page-title {
  margin: 0 0 20px;
  font-size: 20px;
  font-weight: 600;
  color: #1d2129;
}

.toolbar {
  margin-bottom: 16px;
}

.filters {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
