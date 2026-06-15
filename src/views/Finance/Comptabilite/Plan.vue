<template>
  <AdminLayout>
    <div class="p-6 bg-slate-50/50 dark:bg-gray-950/50 min-h-screen backdrop-blur-sm pb-20">

      <!-- Header Section -->
      <div class="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-in">
        <div class="relative">
          <div
            class="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-amani-primary to-amani-accent rounded-full hidden md:block">
          </div>
          <h1 class="text-3xl font-black text-slate-800 dark:text-white uppercase tracking-tighter ">
            Chart of <span class="text-amani-primary">Accounts</span>
          </h1>
          <p class="text-[11px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1 ml-1 flex items-center gap-2">
            <BookOpenIcon class="w-3 h-3 text-amani-primary" />
            Nomenclature officielle des comptes (OHADA / CDC)
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        <!-- Classe 1 -->
        <div
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8 group hover:-translate-y-2 transition-all duration-500 animate-fade-in">
          <div class="flex items-center gap-4 mb-8">
            <div
              class="w-12 h-12 bg-amani-primary text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-amani-primary/20 group-hover:rotate-12 transition-transform">
              1</div>
            <h2 class="font-black uppercase text-sm tracking-widest text-slate-800 dark:text-white ">Capitaux Propres
            </h2>
          </div>
          <ul class="space-y-4">
            <li
              v-for="c in ['101 Capital Social', '106 Réserves', '120 Résultat de l\'exercice', '160 Emprunts Bancaires']"
              :key="c"
              class="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tight flex items-center gap-3 group/item">
              <div class="w-2 h-2 rounded-full bg-amani-primary/40 group-hover/item:scale-150 transition-transform">
              </div>
              {{ c }}
            </li>
          </ul>
        </div>

        <!-- Classe 2 -->
        <div
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8 group hover:-translate-y-2 transition-all duration-500 animate-fade-in"
          style="animation-delay: 0.1s">
          <div class="flex items-center gap-4 mb-8">
            <div
              class="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-emerald-500/20 group-hover:rotate-12 transition-transform">
              2</div>
            <h2 class="font-black uppercase text-sm tracking-widest text-slate-800 dark:text-white ">Immobilisations
            </h2>
          </div>
          <ul class="space-y-4">
            <li
              v-for="c in ['210 Immo. Incorporelle', '220 Immo. Corporelle', '240 Matériel & Mobilier', '280 Amortissements']"
              :key="c"
              class="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tight flex items-center gap-3 group/item">
              <div class="w-2 h-2 rounded-full bg-emerald-500/40 group-hover/item:scale-150 transition-transform"></div>
              {{ c }}
            </li>
          </ul>
        </div>

        <!-- Classe 3 -->
        <div
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8 group hover:-translate-y-2 transition-all duration-500 animate-fade-in"
          style="animation-delay: 0.2s">
          <div class="flex items-center gap-4 mb-8">
            <div
              class="w-12 h-12 bg-amber-500 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/20 group-hover:rotate-12 transition-transform">
              3</div>
            <h2 class="font-black uppercase text-sm tracking-widest text-slate-800 dark:text-white ">Stocks</h2>
          </div>
          <ul class="space-y-4">
            <li
              v-for="c in ['311 Marchandises', '321 Matières Premières', '351 Produits Finis', '371 Stocks en Transit']"
              :key="c"
              class="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tight flex items-center gap-3 group/item">
              <div class="w-2 h-2 rounded-full bg-amber-500/40 group-hover/item:scale-150 transition-transform"></div>
              {{ c }}
            </li>
          </ul>
        </div>

        <!-- Classe 4 -->
        <div
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8 group hover:-translate-y-2 transition-all duration-500 animate-fade-in"
          style="animation-delay: 0.3s">
          <div class="flex items-center gap-4 mb-8">
            <div
              class="w-12 h-12 bg-rose-500 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-rose-500/20 group-hover:rotate-12 transition-transform">
              4</div>
            <h2 class="font-black uppercase text-sm tracking-widest text-slate-800 dark:text-white ">Tiers (S & Y)</h2>
          </div>
          <ul class="space-y-4">
            <li
              v-for="c in ['401 Fournisseurs (Compte Y)', '411 Clients (Compte S)', '421 Personnel (Salaires)', '444 État (Impôts/TVA)']"
              :key="c"
              class="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tight flex items-center gap-3 group/item">
              <div class="w-2 h-2 rounded-full bg-rose-500/40 group-hover/item:scale-150 transition-transform"></div>
              {{ c }}
            </li>
          </ul>
        </div>

        <!-- Classe 5 -->
        <div
          class="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-xl border border-white/20 dark:border-gray-800 shadow-2xl p-8 group hover:-translate-y-2 transition-all duration-500 animate-fade-in"
          style="animation-delay: 0.4s">
          <div class="flex items-center gap-4 mb-8">
            <div
              class="w-12 h-12 bg-cyan-500 text-white rounded-2xl flex items-center justify-center font-black text-xl shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform">
              5</div>
            <h2 class="font-black uppercase text-sm tracking-widest text-slate-800 dark:text-white ">Trésorerie</h2>
          </div>
          <ul class="space-y-4">
            <li v-for="c in ['521 Banques', '571 Caisse', '572 Mobile Money']" :key="c"
              class="text-[11px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-tight flex items-center gap-3 group/item">
              <div class="w-2 h-2 rounded-full bg-cyan-500/40 group-hover/item:scale-150 transition-transform"></div>
              {{ c }}
            </li>
          </ul>
        </div>

        <!-- Classe 6-7 (P&L) -->
        <div
          class="bg-slate-900 rounded-xl border border-white/10 shadow-2xl p-8 group hover:-translate-y-2 transition-all duration-500 animate-fade-in relative overflow-hidden"
          style="animation-delay: 0.5s">
          <div class="absolute -right-8 -top-8 opacity-10 group-hover:scale-110 transition-transform duration-700">
            <TrendingUpIcon class="w-48 h-48 text-amani-primary" />
          </div>

          <div class="flex items-center gap-4 mb-8 relative z-10">
            <div
              class="w-12 h-12 bg-white text-slate-900 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg group-hover:rotate-12 transition-transform">
              6-7</div>
            <h2 class="font-black uppercase text-sm tracking-widest text-white ">Gestion (P&L)</h2>
          </div>

          <div class="grid grid-cols-2 gap-8 relative z-10">
            <div class="space-y-5">
              <p class="text-[10px] font-black text-amani-primary uppercase tracking-widest  flex items-center gap-2">
              <div class="w-1.5 h-1.5 rounded-full bg-amani-primary animate-pulse"></div>
              Charges (Dr)
              </p>
              <ul class="space-y-3">
                <li v-for="c in ['601 Achats', '631 Personnel', '651 Escomptes', '681 Dotations']" :key="c"
                  class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter  hover:text-white transition-colors cursor-default">
                  {{ c }}
                </li>
              </ul>
            </div>
            <div class="space-y-5 border-l border-white/5 pl-6">
              <p class="text-[10px] font-black text-emerald-400 uppercase tracking-widest  flex items-center gap-2">
              <div class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
              Produits (Cr)
              </p>
              <ul class="space-y-3">
                <li v-for="c in ['701 Ventes', '751 Escomptes', '771 Financiers']" :key="c"
                  class="text-[10px] font-bold text-slate-400 uppercase tracking-tighter  hover:text-white transition-colors cursor-default">
                  {{ c }}
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import AdminLayout from '@/components/layout/AdminLayout.vue';
import { BookOpenIcon, TrendingUpIcon } from 'lucide-vue-next';
</script>
