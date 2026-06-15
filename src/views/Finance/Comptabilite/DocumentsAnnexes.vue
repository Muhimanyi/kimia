<template>
    <div
        class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-[2.5rem] border border-white/20 dark:border-gray-800/50 shadow-2xl overflow-hidden animate-fade-in">
        <div class="px-10 py-6 bg-slate-900 flex justify-between items-center relative overflow-hidden">
            <div class="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-white/5 to-transparent"></div>
            <div class="flex items-center gap-4 relative z-10">
                <div class="p-2.5 bg-rose-500 rounded-xl">
                    <LibraryIcon class="w-5 h-5 text-white" />
                </div>
                <h2 class="text-xl font-black text-white uppercase  tracking-tighter">Documents & <span
                        class="text-rose-500">Pièces Comptables</span></h2>
            </div>
            <p class="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]  relative z-10">Archivage
                Numérique</p>
        </div>

        <div class="p-10">
            <!-- Upload Zone -->
            <div
                class="mb-10 p-12 border-4 border-dashed border-slate-100 dark:border-gray-800 rounded-[2rem] flex flex-col items-center justify-center text-slate-400 cursor-pointer hover:bg-amani-primary/[0.02] hover:border-amani-primary/30 transition-all group">
                <div
                    class="p-5 bg-slate-50 dark:bg-gray-800 rounded-2xl mb-4 group-hover:scale-110 group-hover:bg-amani-primary group-hover:text-white transition-all duration-500">
                    <CloudUploadIcon class="w-8 h-8" />
                </div>
                <span
                    class="text-[11px] font-black uppercase tracking-widest group-hover:text-amani-primary transition-colors ">Glisser-déposer
                    ou téléverser une pièce jointe</span>
                <p class="text-[9px] font-bold text-slate-400 mt-2">Formats acceptés: PDF, JPG, PNG (Max 10MB)</p>
            </div>

            <!-- Documents List -->
            <div class="space-y-4">
                <div v-for="doc in documents" :key="doc.id"
                    class="p-5 bg-white dark:bg-gray-800/50 rounded-2xl border border-slate-50 dark:border-gray-800 flex justify-between items-center group hover:shadow-xl transition-all duration-300">
                    <div class="flex items-center gap-5">
                        <div
                            class="w-12 h-12 bg-rose-500/10 text-rose-500 rounded-xl flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-all">
                            <FileTextIcon class="w-5 h-5" />
                        </div>
                        <div>
                            <p
                                class="text-sm font-black uppercase  tracking-tight text-slate-800 dark:text-white group-hover:text-rose-500 transition-colors">
                                {{ doc.name }}</p>
                            <p class="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 ">{{ doc.date
                                }} <span class="mx-2">•</span> {{ doc.size }}</p>
                        </div>
                    </div>
                    <button
                        class="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 dark:bg-gray-800 text-slate-400 hover:bg-amani-primary hover:text-white transition-all group/btn shadow-sm">
                        <DownloadIcon class="w-4 h-4 group-hover/btn:translate-y-0.5 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import {
    CloudUploadIcon, DownloadIcon, FileTextIcon,
    LibraryIcon
} from 'lucide-vue-next';
import { ref } from 'vue';

const documents = ref([
    { id: 1, name: 'Relevé Bancaire Janvier 2026.pdf', date: '05/02/2026', size: '1.2 MB' },
    { id: 2, name: 'Facture Achat #99281.pdf', date: '02/02/2026', size: '450 KB' },
    { id: 3, name: 'Déclaration TVA T4 2025.pdf', date: '15/01/2026', size: '2.1 MB' },
]);
</script>
