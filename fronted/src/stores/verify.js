import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useVerifyStore = defineStore('verify', () => {
  const ws = ref(null)
  const connected = ref(false)
  const frameUrl = ref('')
  const result = ref(null)
  const statusMessage = ref('')

  function connect(url) {
    if (ws.value) close()

    const socket = new WebSocket(url)
    ws.value = socket

    socket.onopen = () => {
      connected.value = true
      statusMessage.value = '已连接'
    }

    socket.onmessage = (event) => {
      if (event.data instanceof Blob) {
        if (frameUrl.value) URL.revokeObjectURL(frameUrl.value)
        frameUrl.value = URL.createObjectURL(event.data)
      } else {
        try {
          const msg = JSON.parse(event.data)
          if (msg.type === 'result') {
            result.value = msg
          }
          if (msg.message) {
            statusMessage.value = msg.message
          }
        } catch {
          statusMessage.value = event.data
        }
      }
    }

    socket.onclose = () => {
      connected.value = false
      statusMessage.value = '连接已断开'
    }

    socket.onerror = () => {
      statusMessage.value = '连接出错'
    }
  }

  function close() {
    ws.value?.close()
    ws.value = null
    connected.value = false
    if (frameUrl.value) {
      URL.revokeObjectURL(frameUrl.value)
      frameUrl.value = ''
    }
  }

  function reset() {
    close()
    result.value = null
    statusMessage.value = ''
  }

  return { ws, connected, frameUrl, result, statusMessage, connect, close, reset }
})
