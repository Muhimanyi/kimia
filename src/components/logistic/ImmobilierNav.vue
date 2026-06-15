<template>
    <div class="bg-white/60 dark:bg-slate-900/60 backdrop-blur-md rounded-xl border border-white/20 dark:border-slate-800 sticky top-0 z-30 shadow-sm">
        <!-- Stats Cards -->
        <div class="p-3 border-b border-slate-100 dark:border-slate-800 bg-gradient-to-r from-amani-primary/5 to-amani-accent/5">
            <div class="grid grid-cols-3 gap-2 text-[9px] font-black uppercase">
                <div class="text-center p-2 bg-white/80 dark:bg-slate-800 rounded-lg">
                    <div class="text-amani-primary">{{ totalCount }}</div>
                    <div class="text-slate-400">Total</div>
                </div>
                <div class="text-center p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div class="text-green-600">{{ louableCount }}</div>
                    <div class="text-green-400">Louables</div>
                </div>
                <div class="text-center p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div class="text-blue-600">{{ interneCount }}</div>
                    <div class="text-blue-400">Internes</div>
                </div>
            </div>
        </div>
        
        <!-- Nav + Quick List -->
        <div class="flex items-stretch">
            <div class="flex-1 flex items-center p-1.5 overflow-x-auto no-scrollbar">
                <nav class="flex space-x-1 bg-slate-100/50 dark:bg-slate-800/50 p-1 rounded-xl w-full justify-between">
                    <button v-for="(comp, key) in menuItems" :key="key" @click="emit('navigate', key)" :class="[
                        'flex items-center gap-2 p-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 rounded-xl whitespace-nowrap',
                        currentView === key
                            ? 'bg-amani-primary text-white shadow-lg scale-105'
                            : 'text-slate-500 hover:text-amani-primary dark:text-slate-400 dark:hover:text-white hover:bg-white dark:hover:bg-slate-700'
                    ]">
                        <span class="text-xs">{{ comp.icon }}</span>
                        {{ comp.label }}
                    </button>
                </nav>
            </div>
        </div>

        <!-- Quick Access Immobiliers-Produits -->
        <div v-if="currentView === 'Liste'" class="border-t border-slate-100 dark:border-slate-800 p-3 bg-slate-50/30 dark:bg-slate-800/30">
            <div class="flex items-center justify-between mb-2">
                <span class="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Building2 class="w-3 h-3 text-amani-accent" />
                    Immobilier-Produits
                </span>
                <span class="text-[8px] text-slate-400">{{ quickAccessList.length }} items</span>
            </div>
            <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                <button v-for="item in quickAccessList" :key="item.id" 
                    @click="emit('select', item)"
                    :class="[
                        'shrink-0 px-3 py-1.5 rounded-lg text-[9px] font-black uppercase transition-all flex flex-col items-center gap-0.5 min-w-[80px]',
                        item.type === 'louable' 
                            ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50' 
                            : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50'
                    ]">
                    <span class="truncate max-w-[70px]">{{ item.nom.substring(0, 12) }}</span>
                    <span class="text-[7px] opacity-70">{{ item.type === 'louable' ? '💰' : '🏢' }}</span>
                </button>
                <div v-if="quickAccessList.length === 0" class="text-[8px] text-slate-400 italic px-2">
                    Aucun immobilier
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { Building2 } from 'lucide-vue-next'

const props = defineProps({
    menuItems: { type: Object, required: true },
    currentView: { type: String, default: 'dashboard' },
    immobiliers: { type: Array, default: () => [] }
})

const emit = defineEmits(['navigate', 'select'])

const totalCount = computed(() => props.immobiliers.length)
const louableCount = computed(() => props.immobiliers.filter(i => i.type === 'louable').length)
const interneCount = computed(() => props.immobiliers.filter(i => i.type === 'interne').length)

const quickAccessList = computed(() => {
    return props.immobiliers.slice(0, 5)
})
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>