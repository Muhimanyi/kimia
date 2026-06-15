<template>
  <Modal @close="$emit('close')">
    <template #body>
      <div
        class="no-scrollbar relative w-full max-w-[1000px] max-h-[90vh] overflow-y-auto rounded-xl bg-white/95 backdrop-blur-3xl p-6 dark:bg-slate-900/95 lg:p-8 shadow-2xl transition-all duration-300 animate-slide-up ring-1 ring-slate-200 dark:ring-slate-800 font-inter"
      >
        <!-- Modal Header (Controls) -->
        <div class="flex justify-between items-center mb-10 shrink-0 print:hidden relative z-10">
          <div class="flex items-center gap-6">
            <div
              class="w-16 h-16 bg-amani-primary rounded-xl flex items-center justify-center shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500"
            >
              <FileText class="w-8 h-8 text-white drop-shadow-lg" />
            </div>
            <div>
              <h3
                class="text-2xl font-black uppercase tracking-tighter text-amani-primary dark:text-white leading-none font-poppins"
              >
                Aperçu <span class="text-amani-accent">Facture</span>
              </h3>
              <p class="text-[10px] font-black uppercase text-slate-400 mt-2 tracking-widest">
                Prêt pour impression professionnelle
              </p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <button
              @click="printInvoice"
              class="px-8 py-4 bg-amani-primary text-white rounded-xl text-[11px] font-black uppercase shadow-xl hover:bg-amani-primary/90 hover:scale-105 transition-all flex items-center gap-3 font-poppins"
            >
              <Printer class="w-5 h-5" /> Imprimer / PDF
            </button>
            <button
              @click="$emit('close')"
              class="p-2 text-slate-400 hover:text-rose-500 transition-colors"
            >
              <X class="w-8 h-8" />
            </button>
          </div>
        </div>

        <!-- Invoice Content (Printable Area) -->
        <div
          id="invoice-printable"
          class="bg-white p-8 lg:p-12 rounded-xl text-slate-900 border border-slate-100 shadow-inner relative overflow-hidden"
        >
          <div
            class="absolute top-0 right-0 w-64 h-64 bg-amani-primary/[0.02] rounded-full -mr-32 -mt-32"
          ></div>

          <!-- Header -->
          <div class="flex justify-between items-center mb-20 relative z-10">
            <div class="flex gap-4 items-center">
              <img src="/top-elements.png" alt="" class="h-6 w-auto" />
              <div class="flex gap-4 items-center">
                <div
                  class="w-12 h-12 bg-amani-primary rounded-full flex items-center justify-center"
                >
                  <h1 class="text-3xl font-black tracking-tighter uppercase text-white">AV</h1>
                </div>
                <div class="flex flex-col">
                  <h1
                    class="text-2xl font-black tracking-tighter uppercase text-amani-primary font-poppins"
                  >
                    Amani Vision
                  </h1>
                  <p class="text-sm font-medium mt-1 text-amani-secondary">Solutions Innovantes</p>
                </div>
              </div>
            </div>
            <div class="flex gap-12">
              <div class="text-right text-xs text-slate-600 mt-2 space-y-0.5">
                <p>Tel: +243 000 000 000</p>
                <p>contact@amanivision.com</p>
                <p>RCCM: CD/KIN/RCCM/12-B-0000</p>
              </div>
            </div>
          </div>
          <div class="bg-amani-primary text-white p-4 mt-5">
            <h1
              class="text-2xl font-bold uppercase text-center font-poppins"
              style="letter-spacing: 0.2px"
            >
              Dossier de Vente #{{ invoiceNumber }}
            </h1>
          </div>
          <!-- Parties -->
          <div
            class="grid grid-cols-2 gap-12 mb-20 pb-12 border-b border-slate-100 relative z-10 mt-10"
          >
            <div>
              <p class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] mb-4">
                Client Mandataire :
              </p>
              <h3
                class="text-3xl font-black uppercase tracking-tighter text-amani-primary mb-3 font-poppins"
              >
                {{ client.nom }}
              </h3>
              <div
                class="space-y-2 text-[10px] font-black text-slate-500 uppercase tracking-widest"
              >
                <p v-if="client.adresse" class="flex items-center gap-2">
                  <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                  {{ client.adresse }}
                </p>
                <p v-if="client.telephone" class="flex items-center gap-2">
                  <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                  Tél: {{ client.telephone }}
                </p>
                <p v-if="client.email" class="flex items-center gap-2">
                  <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
                  {{ client.email }}
                </p>
              </div>
            </div>
            <div class="text-right flex flex-col items-end">
              <p class="text-[9px] font-black uppercase text-amani-accent tracking-[0.3em] mb-4">
                Conditions de règlement :
              </p>
              <div class="space-y-3">
                <div class="px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 inline-block">
                  <p class="text-[10px] font-black uppercase text-amani-primary">
                    Mode: {{ creditTotal ? 'Crédit' : creditPartiel ? 'Partiel' : 'Comptant' }}
                  </p>
                </div>
                <div class="relative z-10">
                  <p
                    class="text-[9px] font-black uppercase text-slate-400 mt-6 mb-2 tracking-widest"
                  >
                    Date d'émission
                  </p>
                  <p class="text-xs font-black uppercase text-slate-600">{{ currentDate }}</p>
                </div>
                <div>
                  <p
                    :class="resteAPayer > 0 ? 'text-rose-500' : 'text-emerald-500'"
                    class="text-xs font-black uppercase tracking-widest"
                  >
                    {{
                      resteAPayer > 0
                        ? 'Solde Restant à percevoir'
                        : 'Paiement intégralement Terminé'
                    }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Items Table -->
          <table class="w-full mb-16 relative z-10">
            <thead>
              <tr
                class="border-b-2 border-amani-primary text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] font-poppins"
              >
                <th class="py-6 text-left">Désignation des Articles / Services</th>
                <th class="py-6 text-center">Qté</th>
                <th class="py-6 text-right">P.U ($)</th>
                <th class="py-6 text-right">Total ($)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr
                v-for="item in cartItems"
                :key="'p-' + item.id"
                class="text-xs font-black uppercase"
              >
                <td class="py-6">
                  <p class="text-amani-primary font-black font-poppins text-sm leading-tight">
                    {{ item.name }}
                  </p>
                  <p class="text-[8px] text-slate-400 tracking-widest mt-1.5">
                    Produit Physique ({{ item.unite }})
                  </p>
                </td>
                <td class="py-6 text-center text-slate-600 font-mono">{{ item.quantity }}</td>
                <td class="py-6 text-right text-slate-600 font-mono">
                  {{ item.priceAjuste.toLocaleString() }}
                </td>
                <td class="py-6 text-right text-amani-primary font-black font-poppins">
                  ${{ (item.priceAjuste * item.quantity).toLocaleString() }}
                </td>
              </tr>
              <tr v-for="s in cartSItems" :key="'s-' + s.id" class="text-xs font-black uppercase">
                <td class="py-6">
                  <p class="text-amani-primary font-black font-poppins text-sm leading-tight">
                    {{ s.libele || s.name }}
                  </p>
                  <p class="text-[8px] text-amani-accent tracking-widest mt-1.5">{{ s.type || s.category }}</p>
                  <div class="mt-1 flex flex-wrap gap-1">
                    <span class="text-[7px] px-1.5 py-0.5 bg-indigo-50 rounded text-indigo-500">{{ s.modeVente === 'produit' ? 'Vente' : 'Alouage' }}</span>
                    <span v-if="s.agents > 0 && s.modeVente !== 'produit'" class="text-[7px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-500">{{ s.agents }} prest.</span>
                    <span v-if="s.duree > 0 && s.modeVente !== 'produit'" class="text-[7px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-500">{{ s.duree }} {{ s.dureeUnite }}</span>
                    <span v-if="s.unite !== 'FORFAIT'" class="text-[7px] px-1.5 py-0.5 bg-slate-100 rounded text-slate-500">/{{ s.unite }}</span>
                    <span v-for="f in s.facteurs" :key="f.key" class="text-[7px] px-1.5 py-0.5 bg-indigo-50 rounded text-indigo-500">{{ f.key }}: {{ f.value }}</span>
                  </div>
                </td>
                <td class="py-6 text-center text-slate-600 font-mono">{{ s.quantity }}</td>
                <td class="py-6 text-right text-slate-600 font-mono">
                  {{ s.priceAjuste.toLocaleString() }}
                </td>
                <td class="py-6 text-right text-amani-primary font-black font-poppins">
                  ${{
                    s.modeVente === 'produit'
                      ? ((s.priceAjuste || 0) * (s.quantity || 1)).toLocaleString()
                      : ((s.priceAjuste || 0) * (s.quantity || 1) * (s.agents || 1) * (s.duree || 1)).toLocaleString()
                  }}
                </td>
              </tr>
              <tr v-for="a in cartAItems" :key="'a-' + a.id" class="text-xs font-black uppercase">
                <td class="py-6">
                  <p class="text-amani-primary font-black font-poppins text-sm leading-tight">
                    {{ a.name }}
                  </p>
                  <p class="text-[8px] text-slate-400 tracking-widest mt-1.5">
                    Louage d'Actif ({{ a.unite }})
                  </p>
                </td>
                <td class="py-6 text-center text-slate-600 font-mono">{{ a.quantity }}</td>
                <td class="py-6 text-right text-slate-600 font-mono">
                  {{ a.priceAjuste.toLocaleString() }}
                </td>
                <td class="py-6 text-right text-amani-primary font-black font-poppins">
                  ${{ (a.priceAjuste * a.quantity).toLocaleString() }}
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Totals -->
          <div class="flex justify-end pt-12 relative z-10">
            <div class="w-full max-w-sm space-y-4">
              <div class="flex justify-between items-center text-slate-400 px-4">
                <p class="text-[10px] font-black uppercase tracking-widest">
                  Sous-total Hors Taxes
                </p>
                <p class="text-sm font-black font-mono">${{ grandTotal.toLocaleString() }}</p>
              </div>
              <div
                v-if="resteAPayer > 0"
                class="flex justify-between items-center text-rose-500 px-4"
              >
                <p class="text-[10px] font-black uppercase tracking-widest">Reliquat à Payer</p>
                <p class="text-sm font-black font-mono">${{ resteAPayer.toLocaleString() }}</p>
              </div>
              <div
                class="flex justify-between items-center bg-amani-primary text-white p-8 rounded-xl shadow-2xl mt-6 relative overflow-hidden group"
              >
                <div
                  class="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"
                ></div>
                <p class="text-[11px] font-black uppercase tracking-[0.3em] relative z-10">
                  Net à Payer (USD)
                </p>
                <p class="text-3xl font-black tracking-tighter font-poppins relative z-10">
                  ${{ totalAPayer.toLocaleString() }}
                </p>
              </div>
            </div>
          </div>

          <!-- Signature -->
          <div class="mt-24 pt-12 border-t border-slate-100 text-center relative z-10">
            <p class="text-[9px] font-black uppercase text-slate-300 tracking-[0.5em] mb-6">
              Document Certifié Amani Vision ERP
            </p>
            <div
              class="w-48 h-24 border-2 border-dashed border-slate-200 rounded-xl mx-auto flex items-center justify-center text-[10px] text-slate-300 uppercase font-black tracking-widest"
            >
              Sceau & Signature
            </div>
          </div>
        </div>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { FileText, X, Printer } from 'lucide-vue-next'
import Modal from '@/components/profile/Modal.vue'

interface InvProductItem {
  id: number | string;
  name: string;
  quantity: number;
  priceAjuste: number;
  unite: string;
}

interface InvServiceItem {
  id: number | string;
  libele?: string;
  name?: string;
  type?: string;
  category?: string;
  modeVente?: string;
  agents?: number;
  duree?: number;
  dureeUnite?: string;
  unite?: string;
  facteurs?: { key: string; value: string }[];
  quantity: number;
  priceAjuste: number;
}

interface InvAssetItem {
  id: number | string;
  name: string;
  quantity: number;
  priceAjuste: number;
  unite: string;
}

defineProps({
  client: Object,
  cartItems: { type: Array as PropType<InvProductItem[]>, default: () => [] },
  cartSItems: { type: Array as PropType<InvServiceItem[]>, default: () => [] },
  cartAItems: { type: Array as PropType<InvAssetItem[]>, default: () => [] },
  grandTotal: Number,
  totalAPayer: Number,
  resteAPayer: Number,
  creditTotal: Boolean,
  creditPartiel: Boolean,
})

defineEmits(['close'])

const invoiceNumber = `FAC-${Math.floor(Math.random() * 90000) + 10000}`
const currentDate = new Date().toLocaleDateString('fr-FR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
})

const printInvoice = () => {
  window.print()
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

@media print {
  .print\:hidden {
    display: none !important;
  }
  #invoice-printable {
    padding: 0 !important;
    margin: 0 !important;
    width: 100% !important;
    border: none !important;
    box-shadow: none !important;
  }
  :deep(.modal) {
    position: relative !important;
    background: white !important;
    display: block !important;
  }
}
</style>
