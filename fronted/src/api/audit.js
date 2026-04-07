import request from './request'

export function getAuditLogs(params) {
  return request.get('/audit/logs', { params })
}

export function getAuditStats(params) {
  return request.get('/audit/stats', { params })
}
