<template>
    <div class="bg-white dark:bg-amani-dark-surface rounded-xl border border-slate-100 dark:border-amani-dark-border shadow-xl flex flex-col h-full overflow-hidden">
        <div class="p-6 border-b border-slate-50 dark:border-amani-dark-border">
            <h3 class="text-sm font-black uppercase tracking-widest text-amani-primary dark:text-white flex items-center gap-3 font-poppins">
                <Users class="w-5 h-5 text-amani-accent" /> Base Clients
            </h3>
        </div>

        <div class="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-6 font-inter">
            <ClientSelector 
                :model-value="selectedId"
                :clients="clientsNormalized"
                @update:model-value="$emit('select-id', $event)"
                @created="$emit('created', $event)"
            />
        </div>

        <div class="p-4 border-t border-slate-50 dark:border-amani-dark-border bg-slate-50/50 dark:bg-amani-dark-bg/20">
            <div class="p-4 bg-white/50 dark:bg-white/5 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                <p class="text-[9px] font-black uppercase text-slate-400 text-center">Gestion Centralisée des Comptes</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { Users } from 'lucide-vue-next';
import ClientSelector from '@/components/marketing/ClientSelector.vue';

const props = defineProps({
    clients: Array,
    selectedId: [Number, String],
    searchQuery: String
});

const emit = defineEmits(['update:searchQuery', 'select-id', 'created', 'select']);

// Normalize clients for the selector if they use different field names
const clientsNormalized = computed(() => {
    return props.clients.map(c => ({
        id: c.id,
        name: c.nom || c.name,
        city: c.adresse || c.city || 'N/A'
    }));
});
</script>
