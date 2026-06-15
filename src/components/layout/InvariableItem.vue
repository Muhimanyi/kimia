<template>
  <li class="border rounded p-2 bg-gray-50">
    <!-- Ligne principale -->
    <div class="flex items-center justify-between space-x-2">
      <div class="flex items-center space-x-2">
        <!-- Toggle enfants -->
        <button
          v-if="invariable.children && invariable.children.length"
          @click="open = !open"
          class="text-indigo-600 font-bold"
        >
          {{ open ? '-' : '+' }}
        </button>

        <input
          v-model="invariable.nom"
          class="border rounded px-2 py-1 focus:ring focus:ring-indigo-300"
          placeholder="Nom de l'invariable"
        />
      </div>

      <div class="flex space-x-1">
        <button
          @click="$emit('remove', index)"
          class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          Supprimer
        </button>
        <button
          @click="addChild"
          class="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
        >
          + Sous-inv
        </button>
      </div>
    </div>

    <!-- Valeurs -->
    <div class="mt-2 space-y-1 ml-6">
      <div v-for="(val, vidx) in invariable.values" :key="vidx" class="flex items-center space-x-2">
        <input
          v-model="val.description"
          placeholder="Description"
          class="flex-1 border rounded px-2 py-1"
        />
        <input
          v-model="val.selection"
          placeholder="Sélection"
          class="w-32 border rounded px-2 py-1"
        />
        <button
          @click="removeValue(vidx)"
          class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
        >
          X
        </button>
      </div>
      <button
        @click="addValue"
        class="mt-1 bg-indigo-500 text-white px-2 py-1 rounded hover:bg-indigo-600"
      >
        + Valeur
      </button>
    </div>

    <!-- Enfants -->
    <ul
      v-if="invariable.children && invariable.children.length && open"
      class="mt-2 ml-4 space-y-1"
    >
      <InvariableItem
        v-for="(child, cidx) in invariable.children"
        :key="cidx"
        :invariable="child"
        :index="cidx"
        @remove="removeChild"
      />
    </ul>
  </li>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  invariable: Object,
  index: Number,
})

const emit = defineEmits(['remove'])

const open = ref(true)

// Ajouter une valeur
const addValue = () =>
  props.invariable.values.push({ description: '', descriptionText: '', selection: '' })
const removeValue = (vidx) => props.invariable.values.splice(vidx, 1)

// Ajouter un enfant
const addChild = () =>
  props.invariable.children.push({
    nom: 'Nouvelle invariable',
    values: [{ description: '', descriptionText: '', selection: '' }],
    children: [],
  })
const removeChild = (cidx) => props.invariable.children.splice(cidx, 1)
</script>
