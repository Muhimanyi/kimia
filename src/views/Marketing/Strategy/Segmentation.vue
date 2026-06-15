<template>
   <AdminLayout>
      <div class="h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden font-inter">
         <header class="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 shrink-0 z-20">
            <div class="flex items-center gap-4">
               <router-link to="/Segmentation" class="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center hover:bg-indigo-600/20 transition-all">
                  <ArrowLeft class="w-5 h-5 text-indigo-600" />
               </router-link>
               <div>
                  <div class="flex items-center gap-2">
                     <h1 class="text-base font-black uppercase tracking-tighter text-slate-900 dark:text-white leading-none">
                        {{ segmentation?.nom || 'Segmentation' }}
                     </h1>
                     <button @click="renommer" class="text-slate-300 hover:text-indigo-500 transition-colors">
                        <Edit class="w-3 h-3" />
                     </button>
                  </div>
                  <p class="text-[8px] text-slate-400 uppercase tracking-widest font-bold leading-none mt-0.5">
                     Analyse de Pénétration
                  </p>
               </div>
            </div>
            <div class="flex items-center gap-3">
               <span class="text-[8px] text-slate-400 font-bold">{{ stepsCount }} étape(s)</span>
               <button @click="sauvegarder"
                  class="px-5 py-2 bg-indigo-600 text-white rounded-xl text-[9px] font-black uppercase tracking-wider shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center gap-2">
                  <Save class="w-3.5 h-3.5" /> Enregistrer
               </button>
            </div>
         </header>
         <main class="flex-1 overflow-hidden p-4">
            <div class="h-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col">
               <div class="flex-1 overflow-y-auto p-3">
                  <StepWizard v-if="segmentation" :key="segmentation.id"
                     :model-value="segmentation.steps"
                     @update:model-value="onStepsUpdate" />
               </div>
            </div>
         </main>
      </div>
   </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AdminLayout from "@/components/layout/AdminLayout.vue"
import StepWizard from "@/components/strategy/StepWizard.vue"
import { useSimmStore } from '@/composables/useSimmStore'
import { ArrowLeft, Edit, Save } from 'lucide-vue-next'

defineOptions({ name: 'SegmentationDetail' })
const route = useRoute()
const router = useRouter()
const store = useSimmStore()

const segmentation = computed(() => store.getSegmentation(route.params.id as string))
const stepsCount = computed(() => segmentation.value?.steps?.length || 0)

function onStepsUpdate(steps: any) {
   if (!segmentation.value) return
   store.updateSegmentation(segmentation.value.id, { steps })
}

function sauvegarder() {
   if (!segmentation.value) return
   store.updateSegmentation(segmentation.value.id, {})
   // go back to list
   router.push('/Segmentation')
}

function renommer() {
   if (!segmentation.value) return
   const newName = prompt('Nom:', segmentation.value.nom)
   if (newName?.trim()) {
      store.updateSegmentation(segmentation.value.id, { nom: newName.trim() })
   }
}
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 10px; }
</style>
