<template>
  <Transition name="fade">
    <div v-if="modelValue" class="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <Transition name="slide">
        <div v-if="modelValue" class="bg-white border border-black w-full max-w-sm">
          <div class="px-6 py-5">
            <h2 class="mono text-xs tracking-widest mb-3">HAPUS PRODUK</h2>
            <p class="text-sm text-gray-600 mb-1">Anda yakin ingin menghapus:</p>
            <p class="font-semibold text-base mb-3">"{{ productName }}"</p>
            <p class="text-xs text-gray-400 mono">Tindakan ini tidak dapat dibatalkan.</p>
          </div>
          <div class="px-6 py-4 border-t border-black flex justify-end gap-3">
            <button @click="$emit('update:modelValue', false)"
              class="border border-black px-5 py-2 text-xs mono hover:bg-gray-50 transition">
              BATAL
            </button>
            <button @click="$emit('confirm')" :disabled="loading"
              class="bg-black text-white px-5 py-2 text-xs mono hover:bg-gray-900 transition disabled:opacity-50 flex items-center gap-2">
              <span v-if="loading" class="w-3 h-3 border border-white border-t-transparent rounded-full spin"></span>
              {{ loading ? 'MENGHAPUS...' : 'HAPUS' }}
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  modelValue: Boolean,
  productName: { type: String, default: '' },
  loading: { type: Boolean, default: false },
})
defineEmits(['update:modelValue', 'confirm'])
</script>
