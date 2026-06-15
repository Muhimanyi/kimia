<template>
  <div class="mb-8 overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-sm">
    <div v-if="title" class="px-5 py-4 border-b border-slate-200 bg-slate-50/50">
      <h3 class="text-lg font-semibold text-slate-700">{{ title }}</h3>
    </div>
    <table class="w-full text-sm text-left">
      <thead class="text-xs uppercase bg-slate-50 text-slate-600 font-bold">
        <tr>
          <th class="px-6 py-4">Libellé</th>
          <th class="px-6 py-4 text-right border-l border-slate-200">Année N</th>
          <th class="px-6 py-4 text-right border-l border-slate-200">Année N+1</th>
          <th class="px-6 py-4 text-right border-l border-slate-200">Année N+2</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200">
        <slot></slot>
      </tbody>
      <tfoot v-if="$slots.footer" class="border-t-2 border-slate-300">
        <slot name="footer"></slot>
      </tfoot>
    </table>
  </div>
</template>

<script setup>
defineProps({
  title: String
});
</script>
