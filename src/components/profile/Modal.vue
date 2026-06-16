<template>
  <div class="fixed inset-0 z-[99999] overflow-y-auto">
    <div class="flex items-center justify-center min-h-full p-4">
      <div
        class="fixed inset-0 bg-gray-400/50 backdrop-blur-[32px]"
        aria-hidden="true"
        @click="$emit('close')"
      ></div>
      <div class="relative w-full">
        <slot name="body"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
// No additional setup needed
</script>
