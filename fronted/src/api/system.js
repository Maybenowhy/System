import request from './request'

export function getSystemStatus() {
  return request.get('/system/status')
}
