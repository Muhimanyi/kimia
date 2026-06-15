<template>
    <div class="bg-white dark:bg-amani-dark-surface rounded-xl p-6 shadow-2xl border border-slate-100 dark:border-amani-dark-border relative mb-8">
        <!-- Terminal Aesthetic Accent -->
        <div class="absolute top-0 left-0 w-1 h-full bg-[#3F5EB5]"></div>
        <div class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/5 rounded-full blur-3xl -mr-20 -mt-20"></div>

        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 relative z-10">
            <!-- App Identity -->
            <div class="flex items-center gap-6 shrink-0">
                <div class="w-16 h-16 bg-[#3F5EB5] rounded-2xl flex items-center justify-center shadow-xl shadow-[#3F5EB5]/20 transform -rotate-3 hover:rotate-0 transition-all duration-500">
                    <ShoppingBag class="w-8 h-8 text-white" />
                </div>
                <div>
                    <h2 class="text-2xl lg:text-3xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none font-poppins">
                        Terminal <span class="text-amani-accent">Vente</span>
                    </h2>
                    <p class="text-[9px] text-slate-400 uppercase font-black mt-3 flex items-center gap-2 tracking-[0.2em]">
                        <span class="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                        Système Certifié Kimia
                    </p>
                </div>
            </div>

            <!-- Client Search - Hidden Hover / Absolute Block -->
            <div class="relative group/client-search flex-1 w-full max-w-2xl">
                <!-- Trigger (always visible) -->
                <div class="flex items-center gap-3 px-5 py-3 bg-slate-50 dark:bg-amani-dark-bg rounded-xl border border-slate-100 dark:border-slate-800 cursor-pointer group-hover/client-search:opacity-0 group-hover/client-search:invisible transition-all duration-200">
                    <UserCircle class="w-5 h-5 text-slate-300 shrink-0" />
                    <span class="text-[10px] font-black uppercase tracking-widest text-slate-400 truncate">
                        <template v-if="selectedId && selectedClientName">{{ selectedClientName }}</template>
                        <template v-else>Chercher un client...</template>
                    </span>
                </div>
                <!-- Dropdown (hidden by default, absolute on hover) -->
                <div class="absolute top-0 left-0 right-0 opacity-0 invisible group-hover/client-search:opacity-100 group-hover/client-search:visible transition-all duration-300 z-50 bg-white dark:bg-amani-dark-surface rounded-2xl shadow-2xl border border-slate-100 dark:border-amani-dark-border p-4">
                    <ClientSelector 
                        :model-value="selectedId"
                        :clients="clientsNormalized"
                        @update:model-value="$emit('select-id', $event)"
                        @created="$emit('created', $event)"
                        class="!border-none !shadow-none !bg-transparent"
                    />
                </div>
            </div>

            <!-- Actions & Stats -->
            <div class="flex items-center gap-6 shrink-0">
                <div class="text-right">
                    <p class="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Panier Total</p>
                    <p class="text-3xl font-black text-[#3F5EB5] dark:text-amani-accent leading-none font-poppins">
                        {{ grandTotal.toLocaleString() }} <span class="text-sm ml-0.5">$</span>
                    </p>
                </div>

                <div class="h-12 w-px bg-slate-100 dark:bg-slate-800 hidden md:block"></div>

                <div class="flex gap-2 p-1 bg-slate-100 dark:bg-amani-dark-bg rounded-2xl border border-slate-200 dark:border-amani-dark-border">
                    <button 
                        @click="$emit('update:toggleSuivi', !toggleSuivi)"
                        :class="!toggleSuivi ? 'bg-white dark:bg-amani-dark-surface shadow-md text-amani-primary dark:text-white' : 'text-slate-500 hover:text-slate-700'"
                        class="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2 font-inter"
                    >
                        <Activity class="w-4 h-4" /> Suivi
                    </button>
                    <button 
                        @click="$emit('update:togglePanier', !togglePanier)"
                        :class="togglePanier ? 'bg-amani-accent text-white shadow-xl' : 'text-slate-500 hover:text-slate-700'"
                        class="px-5 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all flex items-center gap-2 font-inter"
                    >
                        <ShoppingCart class="w-4 h-4" /> {{ togglePanier ? 'Catalogue' : 'Paiement' }}
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';
import { ShoppingBag, Activity, ShoppingCart, UserCircle } from 'lucide-vue-next';
import ClientSelector from '@/components/marketing/ClientSelector.vue';

const props = defineProps({
    grandTotal: Number,
    toggleSuivi: Boolean,
    togglePanier: Boolean,
    clients: Array,
    selectedId: [Number, String]
});

const emit = defineEmits(['update:toggleSuivi', 'update:togglePanier', 'select-id', 'created']);

const clientsNormalized = computed(() => {
    return (props.clients || []).map(c => ({
        id: c.id,
        name: c.nom || c.name,
        city: c.adresse || c.city || 'N/A'
    }));
});

const selectedClientName = computed(() => {
    if (!props.selectedId) return '';
    const client = (props.clients || []).find(c => c.id == props.selectedId);
    return client ? (client.nom || client.name) : '';
});
</script>

