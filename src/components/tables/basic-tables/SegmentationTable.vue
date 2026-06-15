<template>
  <div class="max-w-[1400px] mx-auto space-y-12 pb-20">
    <!-- Header Section -->
    <header class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8">
      <div class="space-y-2">
        <h1 class="text-3xl font-black text-slate-900 tracking-tight">Segmentation Strategy</h1>
        <p class="text-slate-500 font-medium max-w-2xl">
          Définissez vos segments de marché (B2C & B2B), générez des questionnaires d'étude et visualisez le positionnement de vos produits.
        </p>
      </div>
      
      <div class="flex items-center space-x-3">
        <div class="flex -space-x-2">
           <div v-for="i in 3" :key="i" class="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500">
             U{{ i }}
           </div>
        </div>
        <span class="text-xs font-bold text-slate-400 uppercase tracking-widest">Collaborative Mode</span>
      </div>
    </header>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <!-- Left Column: Segmentation Structure (7/12) -->
      <section class="lg:col-span-7 space-y-8">
        <div class="flex items-center justify-between">
           <h3 class="text-lg font-bold text-slate-800 flex items-center space-x-2">
             <Layers class="w-5 h-5 text-indigo-500" />
             <span>Structure de Segmentation</span>
           </h3>
        </div>
        
        <SegmentAccordion 
          :types="type" 
          @generate="generateQuestionnaire" 
        />

        <!-- Statistics or Info Card -->
        <div class="bg-indigo-600 rounded-xl p-6 text-white shadow-xl shadow-indigo-200 relative overflow-hidden group">
           <div class="relative z-10 space-y-4">
              <h4 class="text-xl font-bold opacity-90">Analyse de Marché Dynamique</h4>
              <p class="text-indigo-100 text-sm leading-relaxed max-w-md">
                Utilisez ces outils pour identifier les besoins spécifiques de chaque segment. 
                Une bonne segmentation permet d'augmenter le ROI de vos campagnes marketing de 
                <span class="font-bold text-white underline decoration-amber-400 decoration-2 underline-offset-4">plus de 30%</span>.
              </p>
              <button class="mt-4 px-6 py-2 bg-white text-indigo-600 rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all active:scale-95">
                Exporter le Rapport
              </button>
           </div>
           
           <TrendingUp class="absolute -bottom-4 -right-4 w-48 h-48 text-indigo-500/30 rotate-12 group-hover:rotate-6 transition-transform duration-700" />
        </div>
      </section>

      <!-- Right Column: Tools & Navigation (5/12) -->
      <aside class="lg:col-span-5 space-y-8 sticky top-6">
        <!-- New Targeting Tool CTA -->
        <div class="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-6 relative overflow-hidden group">
           <div class="relative z-10 space-y-4">
              <div class="p-3 bg-emerald-50 text-emerald-600 rounded-xl w-fit group-hover:scale-110 transition-transform">
                <Crosshair class="w-8 h-8" />
              </div>
              <h3 class="text-2xl font-black text-slate-800">Outil de Ciblage Strategique</h3>
              <p class="text-slate-500 text-sm leading-relaxed">
                Accédez à l'outil complet pour cartographier vos produits et analyser leur positionnement concurrentiel sur le marché.
              </p>
              <router-link 
                to="/Segmentation/Ciblage"
                class="inline-flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold shadow-xl hover:bg-slate-800 transition-all hover:translate-x-1"
              >
                <span>Lancer l'outil</span>
                <ArrowRight class="w-4 h-4" />
              </router-link>
           </div>
           
           <!-- Decorative Background -->
           <div class="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-50 rounded-full opacity-50 blur-3xl"></div>
        </div>

        <QuestionnaireManager 
          v-model:questionnaires="questionnaires" 
        />
      </aside>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Layers, TrendingUp, Crosshair, ArrowRight } from 'lucide-vue-next';

// Components
import SegmentAccordion from '@/components/segmentation/SegmentAccordion.vue';
import QuestionnaireManager from '@/components/segmentation/QuestionnaireManager.vue';

// ================= Questionnaires State =================
const questionnaires = ref([
  {
    title: 'Exemple Questionnaire B2C - Géographique',
    questions: [
      { text: 'Région du client ?', answers: [''] },
      { text: 'Type d’habitat ?', answers: [''] }
    ],
    newQuestion: ''
  }
]);

const generateQuestionnaire = (item) => {
  if (!item || !item.name) return;
  questionnaires.value.unshift({
    title: `Questionnaire: ${item.name}`,
    questions: [
      { text: `Quels sont les besoins spécifiques pour le segment "${item.name}" ?`, answers: [''] },
      { text: `Quels sont les freins à l'achat identifiés pour "${item.name}" ?`, answers: [''] }
    ],
    newQuestion: ''
  });
};

// ================= Segmentation State =================
const type = ref([
  {
    name: 'Business to Consumer (B2C)',
    expanded: true,
    newSegmentName: '',
    segments: [
      {
        name: 'Géographique',
        expanded: false,
        newCriterionName: '',
        criteria: [
          { name: 'Région', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Type d’habitat', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Climat', subCriteria: [], expanded: false, showForm: false, newName: '' }
        ]
      },
      {
        name: 'Sociodémographique',
        expanded: false,
        newCriterionName: '',
        criteria: [
          { name: 'Age', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Sexe', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Revenue annuel', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Génération', subCriteria: [], expanded: false, showForm: false, newName: '' }
        ]
      },
       {
        name: 'Comportementaux',
        expanded: false,
        newCriterionName: '',
        criteria: [
          { name: 'Situations d’achat', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Fidélité à la marque', subCriteria: [], expanded: false, showForm: false, newName: '' }
        ]
      }
    ]
  },
  {
    name: 'Business to Business (B2B)',
    expanded: false,
    newSegmentName: '',
    segments: [
      {
        name: 'Caractéristiques démographiques',
        expanded: false,
        newCriterionName: '',
        criteria: [
          { name: 'Secteur d’activité', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Taille de l’entreprise', subCriteria: [], expanded: false, showForm: false, newName: '' }
        ]
      },
      {
        name: 'Méthodes d’achat',
        expanded: false,
        newCriterionName: '',
        criteria: [
          { name: 'Structure d’achat', subCriteria: [], expanded: false, showForm: false, newName: '' },
          { name: 'Critères d’achat', subCriteria: [], expanded: false, showForm: false, newName: '' }
        ]
      }
    ]
  }
]);
</script>


