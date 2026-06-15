<template>
  <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
    <div class="p-6 border-b border-slate-100 flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <div class="p-2 bg-emerald-50 rounded-xl text-emerald-600">
          <Crosshair class="w-6 h-6" />
        </div>
        <h2 class="text-xl font-bold text-slate-800">Ciblage Produit (Targeting)</h2>
      </div>
    </div>

    <div class="p-6 space-y-8">
      <!-- Formulaire pour labels axes -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
        <div>
          <label class="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Axe X Gauche</label>
          <input
            v-model="xLabelLeft"
            placeholder="Ex: Qualité"
            class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Axe X Droite</label>
          <input
            v-model="xLabelRight"
            placeholder="Ex: Prix"
            class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Axe Y Bas</label>
          <input
            v-model="yLabelBottom"
            placeholder="Ex: Tradition"
            class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all"
          />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Axe Y Haut</label>
          <input
            v-model="yLabelTop"
            placeholder="Ex: Innovation"
            class="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all"
          />
        </div>
      </div>

      <div class="relative flex items-center justify-center p-4 bg-slate-900 rounded-xl shadow-inner min-h-[450px]">
        <canvas 
          ref="ciblageCanvas" 
          width="800" 
          height="400" 
          class="max-w-full rounded-xl"
        ></canvas>
        
        <!-- Legend Overlay (Optional) -->
        <div class="absolute bottom-6 left-6 flex items-center space-x-4 bg-slate-800/80 backdrop-blur-sm p-3 rounded-xl border border-slate-700">
           <div class="flex items-center space-x-2">
             <div class="w-3 h-3 bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.6)]"></div>
             <span class="text-xs text-slate-200 font-medium tracking-tight">Positionnement Produits</span>
           </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { Crosshair } from 'lucide-vue-next';

interface Product {
  name: string;
  x: number;
  y: number;
}

const props = defineProps({
  products: {
    type: Array as () => Product[],
    default: () => []
  }
});

const xLabelLeft = defineModel<string>('xLabelLeft', { default: 'G' });
const xLabelRight = defineModel<string>('xLabelRight', { default: 'D' });
const yLabelBottom = defineModel<string>('yLabelBottom', { default: 'B' });
const yLabelTop = defineModel<string>('yLabelTop', { default: 'H' });

const ciblageCanvas = ref<HTMLCanvasElement | null>(null);

const drawCiblage = () => {
  const canvas = ciblageCanvas.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d')!;
  
  // Clear with a slightly themed background
  ctx.fillStyle = '#0f172a'; // slate-900
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  const w = canvas.width;
  const h = canvas.height;
  const centerX = w / 2;
  const centerY = h / 2;

  // Quadrillage
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 1;
  for (let i = -100; i <= 100; i += 20) {
    const x = centerX + (i / 100) * (w / 2);
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    const y = centerY + (i / 100) * (h / 2);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // Axes
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(centerX, 20); ctx.lineTo(centerX, h - 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, centerY); ctx.lineTo(w - 20, centerY); ctx.stroke();
  
  // Arrows for axes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
  // Y arrows
  ctx.beginPath(); ctx.moveTo(centerX, 15); ctx.lineTo(centerX-5, 25); ctx.lineTo(centerX+5, 25); ctx.fill();
  ctx.beginPath(); ctx.moveTo(centerX, h-15); ctx.lineTo(centerX-5, h-25); ctx.lineTo(centerX+5, h-25); ctx.fill();
  // X arrows
  ctx.beginPath(); ctx.moveTo(w-15, centerY); ctx.lineTo(w-25, centerY-5); ctx.lineTo(w-25, centerY+5); ctx.fill();
  ctx.beginPath(); ctx.moveTo(15, centerY); ctx.lineTo(25, centerY-5); ctx.lineTo(25, centerY+5); ctx.fill();

  // Labels dynamiques
  ctx.fillStyle = '#94a3b8'; // slate-400
  ctx.font = 'bold 12px Inter, sans-serif';
  ctx.textAlign = 'center';
  
  ctx.fillText(xLabelLeft.value.toUpperCase(), 60, centerY - 15);
  ctx.fillText(xLabelRight.value.toUpperCase(), w - 60, centerY - 15);
  ctx.fillText(yLabelTop.value.toUpperCase(), centerX + 70, 40);
  ctx.fillText(yLabelBottom.value.toUpperCase(), centerX + 70, h - 30);

  // Produits
  props.products.forEach(p => {
    const px = centerX + (p.x / 100) * (w / 2);
    const py = centerY - (p.y / 100) * (h / 2);
    
    // Glow effect
    const gradient = ctx.createRadialGradient(px, py, 2, px, py, 12);
    gradient.addColorStop(0, 'rgba(244, 63, 94, 1)'); // rose-500
    gradient.addColorStop(1, 'rgba(244, 63, 94, 0)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(px, py, 12, 0, Math.PI * 2);
    ctx.fill();

    // The dot
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
    
    // Label
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px Inter, sans-serif';
    ctx.shadowBlur = 4;
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.fillText(p.name, px, py - 18);
    ctx.shadowBlur = 0;
  });
};

onMounted(() => drawCiblage());
watch([xLabelLeft, xLabelRight, yLabelTop, yLabelBottom, () => props.products], () => drawCiblage(), { deep: true });
</script>

