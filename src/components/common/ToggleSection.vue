<template>
   <div class="bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-xl border border-white dark:border-slate-800 shadow-xl overflow-hidden transition-all duration-300">
      <button @click="$emit('toggle')"
         class="w-full flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
         <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center"
               :class="iconBgClass">
               <component :is="iconComponent" class="w-5 h-5" :class="iconColorClass" />
            </div>
            <h2 class="text-[13px] font-black uppercase tracking-wider text-slate-800 dark:text-white">{{ title }}</h2>
         </div>
         <div class="flex items-center gap-3">
            <slot name="badge" />
            <ChevronDown class="w-5 h-5 text-slate-400 transition-transform duration-300"
               :class="{ 'rotate-180': open }" />
         </div>
      </button>
      <div v-show="open" class="px-6 pb-4 animate-in fade-in slide-in-from-top-2 duration-200">
         <div class="border-t border-slate-100 dark:border-slate-800 pt-4">
            <slot />
         </div>
      </div>
   </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChevronDown, Building2, Layers, Box } from 'lucide-vue-next'

const props = defineProps<{
   open: boolean
   title: string
   icon: string
}>()

defineEmits<{ toggle: [] }>()

const iconMap: Record<string, unknown> = {
   Building2, Layers, Box
}

const iconComponent = computed(() => iconMap[props.icon] || Building2)

const iconConfig: Record<string, { bg: string; color: string }> = {
   Building2: { bg: 'bg-gradient-to-br from-amani-primary/10 to-blue-500/10', color: 'text-amani-primary' },
   Layers: { bg: 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10', color: 'text-indigo-500' },
   Box: { bg: 'bg-gradient-to-br from-orange-500/10 to-rose-500/10', color: 'text-orange-500' }
}

const iconBgClass = computed(() => iconConfig[props.icon]?.bg || 'bg-slate-100 dark:bg-slate-800')
const iconColorClass = computed(() => iconConfig[props.icon]?.color || 'text-slate-500')
</script>
