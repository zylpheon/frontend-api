<template>
  <Transition name="slide">
    <div
      v-if="visible"
      class="fixed bottom-6 right-6 z-[999] bg-black text-white text-sm font-mono px-5 py-3 flex items-center gap-3 shadow-xl max-w-xs"
    >
      <span :class="type === 'error' ? 'text-red-400' : 'text-green-400'" class="text-base leading-none">
        {{ type === 'error' ? '✕' : '✓' }}
      </span>
      <span>{{ message }}</span>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const visible = ref(false)
const message = ref('')
const type = ref('success')
let timer = null

// ── expose global toast via event bus ──
onMounted(() => {
  window.addEventListener('show-toast', (e) => {
    message.value = e.detail.message
    type.value = e.detail.type || 'success'
    visible.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (visible.value = false), 3000)
  })
})
</script>
