<template>
  <ComponentCard title="Demandes d'achats (Réel Terrain)">
    <div class="space-y-6 p-3">

      <!-- ===================== INFOS DEMANDEUR ===================== -->
      <div class="bg-slate-100 p-4 rounded-xl space-y-3">
        <h2 class="font-semibold text-lg">Informations de la demande</h2>
        <div class="grid grid-cols-3 gap-3 text-sm">
          <div>
            <label class="font-semibold">Demandeur</label>
            <input v-model="form.demandeur" class="input" />
          </div>
          <div>
            <label class="font-semibold">Service</label>
            <input v-model="form.service" class="input" />
          </div>
          <div>
            <label class="font-semibold">Date</label>
            <input type="date" v-model="form.date" class="input" />
          </div>
        </div>
      </div>

      <!-- ===================== PRODUIT ===================== -->
      <div class="flex gap-4 bg-slate-100 p-4 rounded-xl">
        <div class="border p-2 rounded-xl w-40">
          <p class="text-center font-semibold">Produit : {{ form.produit }}</p>
          <img src="/images/user/user-17.jpg" class="w-full rounded" />
        </div>

        <div class="w-full space-y-4">
          <!-- ACHATS DIRECTS -->
          <div class="bg-white p-3 rounded shadow">
            <h3 class="font-semibold text-center mb-3">Achats Directs</h3>
            <table class="table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Quantité</th>
                  <th>Prix</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in achatsDirects" :key="i">
                  <td><input v-model="row.type" class="input-table" /></td>
                  <td><input v-model.number="row.qte" type="number" class="input-table" /></td>
                  <td><input v-model.number="row.prix" type="number" class="input-table" /></td>
                  <td class="font-semibold">{{ row.qte * row.prix }}</td>
                </tr>
                <tr>
                  <td colspan="4" class="text-right">
                    <button class="btn" @click="addDirect">+ Ajouter une ligne</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- ACHATS INDIRECTS -->
          <div class="bg-white p-3 rounded shadow">
            <h3 class="font-semibold text-center mb-3">Achats Indirects</h3>
            <table class="table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Quantité</th>
                  <th>Prix</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, i) in achatsIndirects" :key="i">
                  <td><input v-model="row.type" class="input-table" /></td>
                  <td><input v-model.number="row.qte" type="number" class="input-table" /></td>
                  <td><input v-model.number="row.prix" type="number" class="input-table" /></td>
                  <td class="font-semibold">{{ row.qte * row.prix }}</td>
                </tr>
                <tr>
                  <td colspan="4" class="text-right">
                    <button class="btn" @click="addIndirect">+ Ajouter une ligne</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- ===================== CHARGES DIRECTES ===================== -->
      <div class="bg-slate-100 p-4 rounded-xl">
        <h3 class="font-semibold text-lg mb-3">Charges Directes</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Libellé</th>
              <th>Montant</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(c, i) in chargesDirectes" :key="i">
              <td><input v-model="c.label" class="input-table" /></td>
              <td><input type="number" v-model.number="c.montant" class="input-table" /></td>
              <td><button @click="chargesDirectes.splice(i,1)" class="text-red-500 font-bold">X</button></td>
            </tr>
            <tr>
              <td colspan="3" class="text-right"><button class="btn" @click="addChargeDirect">+ Ajouter</button></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ===================== CHARGES INDIRECTES ===================== -->
      <div class="bg-slate-100 p-4 rounded-xl">
        <h3 class="font-semibold text-lg mb-3">Charges Indirectes</h3>
        <table class="table">
          <thead>
            <tr>
              <th>Libellé</th>
              <th>Montant</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(c, i) in chargesIndirectes" :key="i">
              <td><input v-model="c.label" class="input-table" /></td>
              <td><input type="number" v-model.number="c.montant" class="input-table" /></td>
              <td><button @click="chargesIndirectes.splice(i,1)" class="text-red-500 font-bold">X</button></td>
            </tr>
            <tr>
              <td colspan="3" class="text-right"><button class="btn" @click="addChargeIndirect">+ Ajouter</button></td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </ComponentCard>
</template>

<script setup>
import { ref } from 'vue'
import ComponentCard from '@/components/common/ComponentCard.vue'

const form = ref({
  demandeur: '',
  service: '',
  date: '',
  produit: 'FariBio'
})

const achatsDirects = ref([
  { type: 'Budget de Vente', qte: 3000, prix: 10 },
  { type: 'Budget de Production', qte: 3000, prix: 10 }
])

const achatsIndirects = ref([
  { type: 'Budget de Vente', qte: 2000, prix: 8 },
  { type: 'Budget de Production', qte: 1500, prix: 6 }
])

const chargesDirectes = ref([
  { label: 'Transport', montant: 0 },
])

const chargesIndirectes = ref([
  { label: 'Administration', montant: 0 },
])

const addDirect = () => achatsDirects.value.push({ type: '', qte: 0, prix: 0 })
const addIndirect = () => achatsIndirects.value.push({ type: '', qte: 0, prix: 0 })
const addChargeDirect = () => chargesDirectes.value.push({ label: '', montant: 0 })
const addChargeIndirect = () => chargesIndirectes.value.push({ label: '', montant: 0 })
</script>


