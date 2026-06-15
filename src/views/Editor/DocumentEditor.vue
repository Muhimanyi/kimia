<template>
  <AdminLayout>
    <div
      class="editor-container h-[calc(100vh-80px)] flex overflow-hidden bg-gray-100/50 dark:bg-gray-900/50 transition-colors duration-300"
    >
      <!-- LEFT PANEL: CONFIGURATION -->
      <aside
        class="w-1/3 min-w-[450px] bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-white/10 p-6 flex flex-col gap-6 overflow-y-auto no-print scroll-smooth custom-scrollbar"
      >
        <header class="space-y-4">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-amani-primary/10 rounded-xl flex items-center justify-center">
              <FileEdit class="w-6 h-6 text-amani-primary" />
            </div>
            <h1
              class="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight font-poppins"
            >
              Éditeur de Documents
            </h1>
          </div>

          <!-- MODE SWITCHER -->
          <div class="flex p-1 bg-gray-100 dark:bg-gray-900 rounded-xl">
            <button
              @click="state.mode = 'letter'"
              :class="
                state.mode === 'letter'
                  ? 'bg-white dark:bg-gray-700 text-amani-primary shadow-sm'
                  : 'text-gray-400'
              "
              class="flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all"
            >
              Mode Lettre
            </button>
            <button
              @click="state.mode = 'logistic'"
              :class="
                state.mode === 'logistic'
                  ? 'bg-white dark:bg-gray-700 text-amani-primary shadow-sm'
                  : 'text-gray-400'
              "
              class="flex-1 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all"
            >
              Mode Tableau
            </button>
          </div>
        </header>

        <!-- METADATA FORM -->
        <section class="space-y-4">
          <h3
            class="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-2"
          >
            <Info class="w-3 h-3" /> Informations du Document
          </h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-[9px] font-black uppercase text-gray-400 px-1">N° Document</label>
              <input
                v-model="state.metadata.docNumber"
                type="text"
                class="w-full bg-gray-100 dark:bg-gray-900/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all"
              />
            </div>
            <div class="space-y-1">
              <label class="text-[9px] font-black uppercase text-gray-400 px-1">Date</label>
              <input
                v-model="state.metadata.date"
                type="date"
                class="w-full bg-gray-100 dark:bg-gray-900/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all"
              />
            </div>
          </div>
          <div class="space-y-1">
            <label class="text-[9px] font-black uppercase text-gray-400 px-1"
              >Vos Références (Documents joints / Affaire)</label
            >
            <input
              v-model="state.metadata.references"
              type="text"
              placeholder="Ex: Devis #123, Contrat Cadre..."
              class="w-full bg-gray-100 dark:bg-gray-900/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all"
            />
          </div>
          <div class="space-y-1">
            <label class="text-[9px] font-black uppercase text-gray-400 px-1">Destinataire</label>
            <input
              v-model="state.metadata.recipientName"
              type="text"
              placeholder="Nom du destinataire..."
              class="w-full bg-gray-100 dark:bg-gray-900/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all"
            />
          </div>
          <div class="space-y-1">
            <label class="text-[9px] font-black uppercase text-gray-400 px-1">Objet</label>
            <input
              v-model="state.metadata.subject"
              type="text"
              placeholder="Sujet du courrier..."
              class="w-full bg-gray-100 dark:bg-gray-900/50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-800 dark:text-white focus:ring-2 focus:ring-amani-primary/50 transition-all"
            />
          </div>
        </section>

        <hr class="border-gray-100 dark:border-white/5" />

        <!-- DYNAMIC CONTENT: LETTER MODE -->
        <section v-if="state.mode === 'letter'" class="flex-1 flex flex-col gap-4">
          <div class="flex items-center justify-between">
            <h3 class="text-[10px] font-black uppercase text-gray-400 tracking-widest">
              Contenu du Courrier
            </h3>
            
            <!-- TIPTA TOOLBAR -->
            <div v-if="editor" class="flex gap-1 items-center bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                @click="editor.chain().focus().toggleBold().run()"
                :class="editor.isActive('bold') ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Gras"
              >
                <Bold class="w-4 h-4" />
              </button>
              <button
                @click="editor.chain().focus().toggleItalic().run()"
                :class="editor.isActive('italic') ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Italique"
              >
                <Italic class="w-4 h-4" />
              </button>
              <button
                @click="editor.chain().focus().toggleUnderline().run()"
                :class="editor.isActive('underline') ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Souligné"
              >
                <UnderlineIcon class="w-4 h-4" />
              </button>
              <div class="w-px h-5 bg-gray-300 mx-1"></div>
              <button
                @click="editor.chain().focus().toggleHeading({ level: 1 }).run()"
                :class="editor.isActive('heading', { level: 1 }) ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all text-xs font-bold"
                title="Titre 1"
              >
                H1
              </button>
              <button
                @click="editor.chain().focus().toggleHeading({ level: 2 }).run()"
                :class="editor.isActive('heading', { level: 2 }) ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all text-xs font-bold"
                title="Titre 2"
              >
                H2
              </button>
              <button
                @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
                :class="editor.isActive('heading', { level: 3 }) ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all text-xs font-bold"
                title="Titre 3"
              >
                H3
              </button>
              <div class="w-px h-5 bg-gray-300 mx-1"></div>
              <button
                @click="editor.chain().focus().setTextAlign('left').run()"
                :class="editor.isActive({ textAlign: 'left' }) ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Aligner à gauche"
              >
                <AlignLeft class="w-4 h-4" />
              </button>
              <button
                @click="editor.chain().focus().setTextAlign('center').run()"
                :class="editor.isActive({ textAlign: 'center' }) ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Centrer"
              >
                <AlignCenter class="w-4 h-4" />
              </button>
              <button
                @click="editor.chain().focus().setTextAlign('right').run()"
                :class="editor.isActive({ textAlign: 'right' }) ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Aligner à droite"
              >
                <AlignRight class="w-4 h-4" />
              </button>
              <button
                @click="editor.chain().focus().setTextAlign('justify').run()"
                :class="editor.isActive({ textAlign: 'justify' }) ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Justifier"
              >
                <AlignJustify class="w-4 h-4" />
              </button>
              <div class="w-px h-5 bg-gray-300 mx-1"></div>
              <button
                @click="editor.chain().focus().toggleBulletList().run()"
                :class="editor.isActive('bulletList') ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Liste à puces"
              >
                <List class="w-4 h-4" />
              </button>
              <button
                @click="editor.chain().focus().toggleOrderedList().run()"
                :class="editor.isActive('orderedList') ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Liste numérotée"
              >
                <ListOrdered class="w-4 h-4" />
              </button>
              <button
                @click="editor.chain().focus().toggleBlockquote().run()"
                :class="editor.isActive('blockquote') ? 'bg-amani-primary text-white' : 'text-gray-500 hover:text-gray-700'"
                class="p-1.5 rounded-lg transition-all"
                title="Citation"
              >
                <Quote class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- TIPTA EDITOR -->
          <div v-if="editor" class="flex-1 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden focus-within:ring-4 focus-within:ring-amani-primary/20 focus-within:border-amani-primary transition-all">
            <editor-content :editor="editor" class="tiptap-editor h-full overflow-y-auto p-6 text-[13px] leading-[1.8] prose prose-sm max-w-none dark:prose-invert" />
          </div>
          <div v-else
            class="flex-1 bg-gray-50 dark:bg-gray-900 border-none rounded-xl p-6 text-[13px] leading-relaxed text-gray-700 dark:text-gray-300 focus:ring-2 focus:ring-amani-primary/50 transition-all resize-none shadow-inner min-h-[350px]"
          >
            Chargement de l'éditeur...
          </div>
        </section>

        <!-- DYNAMIC CONTENT: LOGISTIC MODE -->
        <section v-else class="flex-1 flex flex-col gap-6">
          <!-- COLUMNS CONFIG -->
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h3
                class="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-2"
              >
                <LayoutTemplate class="w-3 h-3" /> Gestion des Colonnes
              </h3>
              <button
                @click="addColumn"
                class="px-3 py-1.5 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all flex items-center gap-2"
              >
                <Plus class="w-3 h-3" /> Ajouter Colonne
              </button>
            </div>
            <div class="flex flex-wrap gap-2">
              <div
                v-for="(col, index) in state.tableColumns"
                :key="col.id"
                class="flex items-center gap-2 bg-gray-100 dark:bg-gray-900 px-3 py-2 rounded-xl group border border-transparent hover:border-amani-primary/30 transition-all"
              >
                <input
                  v-model="col.label"
                  class="bg-transparent border-none p-0 text-[10px] font-black uppercase w-20 focus:ring-0"
                />
                <button
                  v-if="state.tableColumns.length > 1"
                  @click="removeColumn(index)"
                  class="text-gray-300 hover:text-red-500 transition-colors"
                >
                  <X class="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <hr class="border-gray-100 dark:border-white/5" />

          <!-- ROWS CONFIG -->
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <h3
                class="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-2"
              >
                <Rows class="w-3 h-3" /> Saisie des Lignes
              </h3>
              <button
                @click="addTableLine"
                class="px-3 py-1.5 bg-amani-primary/10 text-amani-primary rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-amani-primary hover:text-white transition-all flex items-center gap-2"
              >
                <Plus class="w-3 h-3" /> Ajouter Ligne
              </button>
            </div>

            <div class="space-y-3 overflow-y-auto pr-2 max-h-[500px] custom-scrollbar">
              <div
                v-for="(line, rowIndex) in state.tableData"
                :key="rowIndex"
                class="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl space-y-4 relative group border border-transparent hover:border-amani-primary/20 transition-all shadow-sm"
              >
                <button
                  @click="removeTableLine(rowIndex)"
                  class="absolute top-2 right-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 class="w-4 h-4" />
                </button>
                <div class="grid grid-cols-2 gap-4">
                  <div v-for="col in state.tableColumns" :key="col.id" class="space-y-1">
                    <label class="text-[8px] font-bold uppercase text-gray-400 px-1">{{
                      col.label
                    }}</label>
                    <input
                      v-model="line[col.key]"
                      type="text"
                      class="w-full bg-white dark:bg-gray-800 border-none rounded-lg px-3 py-1.5 text-[11px] font-black text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-amani-primary/30 shadow-sm transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- PRINT BUTTON -->
        <button
          @click="printDocument"
          class="w-full py-4 bg-amani-primary text-white rounded-xl font-black uppercase tracking-widest text-[11px] shadow-lg shadow-amani-primary/20 hover:bg-amani-primary-hover transition-all flex items-center justify-center gap-3"
        >
          <Printer class="w-5 h-5" /> Imprimer Document (A4)
        </button>
      </aside>

      <!-- RIGHT PANEL: A4 PREVIEW -->
      <main
        class="flex-1 bg-gray-200 dark:bg-black/50 flex justify-center overflow-y-auto p-12 scroll-smooth font-inter"
      >
        <div id="a4-document" class="a4-page shadow-2xl transition-all duration-500 font-serif">
          <!-- HEADER COMPANY -->
          <div class="w-full flex items-center justify-between pr-10">
            <div class="flex gap-2 items-center">
              <img src="/top-elements.png" alt="" class="bg-red-500 w- h-6" />
              <div class="flex gap-2 items-center">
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
            <div class="text-xs text-gray-600 mt-2 space-y-0.5 text-right pr-10">
              <p>Tel: +243 000 000 000</p>
              <p>contact@amanivision.com</p>
              <p>RCCM: CD/KIN/RCCM/12-B-0000 |</p>
            </div>
          </div>

          <!-- DOCUMENT TITLE BAR -->
          <div class="bg-amani-primary text-white p-4 mt-5">
            <h1
              class="text-2xl font-bold uppercase text-center font-poppins"
              style="letter-spacing: 0.2px"
            >
              {{ state.metadata.subject || 'DOCUMENT' }}
            </h1>
          </div>

          <!-- DOCUMENT INFO -->
          <div class="px-[20mm] py-5">
            <div class="text-[10px] flex justify-between w-full">
              <div class="mt-2 text-left w-64 inline-block">
                <p class="font-bold m-0">
                  <span class="text-gray-500 font-normal">Réf. :</span>
                  {{ state.metadata.docNumber || 'N/A' }}
                </p>
                <p class="font-bold m-0 mt-1">
                  <span class="text-gray-500 font-normal">Date :</span>
                  {{ formatDate(state.metadata.date) || new Date().toLocaleDateString('fr-FR') }}
                </p>
              </div>
              <div class="mt-2 text-left w-64 inline-block">
                <p v-if="state.metadata.references" class="font-bold m-0 mt-1">
                  <span class="text-gray-500 font-normal"> Références :</span>
                  {{ state.metadata.references }}
                </p>
                <p v-if="state.metadata.recipientName">
                  <span class="text-gray-500 font-normal"> A l'ntention de :</span>
                  <span class="font-semibold text-gray-900 uppercase">{{
                    state.metadata.recipientName
                  }}</span>
                </p>
                <p v-if="state.metadata.recipientAddress" class="text-gray-600 mt-1">
                  {{ state.metadata.recipientAddress }}
                </p>
              </div>
            </div>
          </div>

          <!-- CONTENT: LETTER -->
          <div
            v-if="state.mode === 'letter'"
            class="document-body text-[13px] leading-[1.8] text-gray-800 min-h-[450px] font-serif px-[20mm] prose prose-sm max-w-none"
            v-html="state.content"
          ></div>

          <!-- CONTENT: DYNAMIC TABLE -->
          <div v-else class="document-body min-h-[450px] font-sans">
            <table class="w-full border-collapse border-2 border-gray-900">
              <thead>
                <tr class="bg-gray-900">
                  <th
                    v-for="col in state.tableColumns"
                    :key="col.id"
                    class="border border-gray-900 py-3 text-[10px] font-black uppercase text-white tracking-widest text-center"
                  >
                    {{ col.label }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(row, idx) in state.tableData"
                  :key="idx"
                  class="hover:bg-gray-50 transition-colors"
                >
                  <td
                    v-for="col in state.tableColumns"
                    :key="col.id"
                    class="border border-gray-200 py-3 px-4 text-[11px] text-gray-800 font-medium"
                  >
                    {{ row[col.key] || '---' }}
                  </td>
                </tr>
                <!-- Spacer rows -->
                <tr
                  v-if="state.tableData.length < 6"
                  v-for="i in 6 - state.tableData.length"
                  :key="i"
                >
                  <td :colspan="state.tableColumns.length" class="border border-gray-100 h-10"></td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- SIGNATURE AREA -->
          <div class="mt-20 flex justify-end font-sans mx-[20mm]">
            <div class="w-64 text-center border-t-2 border-gray-900 pt-4">
              <p class="text-[10px] font-black uppercase text-gray-900 tracking-widest mb-16">
                Le Responsable
              </p>
              <div class="h-1 w-3/4 mx-auto bg-gray-50 rounded-full opacity-20"></div>
            </div>
          </div>

          <!-- A4 FOOTER -->
          <div id="docFooter" class="absolute bottom-[10mm] left-0 w-full pl-[20mm]">
            <img src="/Bottom-Elements.png" class="w-full h-8 object-cover" alt="" />
          </div>
        </div>
      </main>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { reactive, watch, ref, onMounted, onBeforeUnmount } from 'vue'
import {
  FileEdit,
  Plus,
  Trash2,
  Printer,
  X,
  Info,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  LayoutTemplate,
  Rows,
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  Quote,
} from 'lucide-vue-next'
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import Underline from '@tiptap/extension-underline'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import type { DocumentState } from '@/types/document'

const letterAlignment = ref('justify')

// TipTap Editor
const editor = useEditor({
  content: `<p>Rédigez votre courrier ici...</p>
<p>Cet éditeur WYSIWYG vous permet de :</p>
<ul>
  <li>Mettre en forme votre texte (gras, italique, souligné)</li>
  <li>Créer des titres de différents niveaux</li>
  <li>Aligner le texte (gauche, centre, droite, justifié)</li>
  <li>Créer des listes à puces ou numérotées</li>
  <li>Ajouter des citations</li>
</ul>
<p></p>
<p>Le contenu s'affichera automatiquement dans l'aperçu A4.</p>`,
  extensions: [
    StarterKit.configure({
      heading: {
        levels: [1, 2, 3],
      },
    }),
    Placeholder.configure({
      placeholder: 'Rédigez votre courrier ici...',
    }),
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    Underline,
  ],
  editorProps: {
    attributes: {
      class: 'h-full outline-none min-h-[350px]',
    },
  },
})

// Sync editor content to state for preview
watch(
  () => editor.value?.getHTML(),
  (html) => {
    state.content = html || ''
  }
)

const state = reactive<DocumentState>({
  mode: 'letter',
  metadata: {
    docNumber: 'REF-' + Math.floor(Math.random() * 10000),
    date: new Date().toISOString().substr(0, 10),
    recipientName: '',
    recipientAddress: '',
    subject: '',
    references: '',
  },
  content: '',
  tableColumns: [
    { id: '1', label: 'RÉF', key: 'ref' },
    { id: '2', label: 'DÉSIGNATION', key: 'desc' },
    { id: '3', label: 'QUANTITÉ', key: 'qty' },
    { id: '4', label: 'UNITÉ', key: 'unit' },
  ],
  tableData: [{ ref: 'IT-101', desc: 'Exemple de ligne', qty: '1', unit: 'U' }],
})

// COLUMN LOGIC
const addColumn = () => {
  const newId = Date.now().toString()
  state.tableColumns.push({
    id: newId,
    label: 'NOUVELLE',
    key: 'col_' + newId,
  })
}

const removeColumn = (index: number) => {
  state.tableColumns.splice(index, 1)
}

// ROW LOGIC
const addTableLine = () => {
  const newRow: any = {}
  state.tableColumns.forEach((col) => {
    newRow[col.key] = ''
  })
  state.tableData.push(newRow)
}

const removeTableLine = (index: number) => {
  state.tableData.splice(index, 1)
}

const formatDate = (dateStr: string) => {
  if (!dateStr) return '---'
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

const printDocument = () => {
  window.print()
}

watch(
  () => state.mode,
  (newMode) => {
    state.metadata.subject = newMode === 'letter' ? 'NOTE DE SERVICE' : 'BORDEREAU DE LIVRAISON'
  },
)

// Cleanup
onBeforeUnmount(() => {
  editor.value?.destroy()
})
</script>

<style scoped>
.font-poppins {
  font-family: 'Poppins', sans-serif;
}

/* TipTap Editor Styles */
.tiptap-editor {
  color: #374151;
}

.dark .tiptap-editor {
  color: #d1d5db;
}

.tiptap-editor:focus {
  outline: none;
}

.tiptap-editor p {
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
}

.tiptap-editor h1 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563eb;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

.tiptap-editor h2 {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2563eb;
  margin-top: 1.25rem;
  margin-bottom: 0.5rem;
}

.tiptap-editor h3 {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

.tiptap-editor ul {
  list-style-type: disc;
  list-style-position: inside;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  padding-left: 1rem;
}

.tiptap-editor ol {
  list-style-type: decimal;
  list-style-position: inside;
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  padding-left: 1rem;
}

.tiptap-editor blockquote {
  border-left: 4px solid #2563eb;
  padding-left: 1rem;
  font-style: italic;
  margin-top: 1rem;
  margin-bottom: 1rem;
  color: #4b5563;
}

.tiptap-editor .is-editor-empty:first-child::before {
  color: #9ca3af;
  float: left;
  height: 0;
  pointer-events: none;
  content: attr(data-placeholder);
}

/* A4 SIMULATION */
.a4-page {
  width: 210mm;
  min-height: 297mm;
  background: white;
  padding: 10mm 0mm;
  position: relative;
  box-sizing: border-box;
  color: #111;
}

.doc-divider {
  height: 4px;
  background: #111;
  width: 50px;
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}

/* PRINT STYLES - Matching DynamicDocPreview */
@media print {
  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  @page {
    size: A4;
    margin: 0;
  }

  body * {
    visibility: hidden;
  }

  body.is-previewing {
    background-color: white !important;
  }

  .printable-document,
  .printable-document *,
  #a4-document,
  #a4-document * {
    visibility: visible;
  }

  #a4-document {
    position: absolute;
    left: 0;
    top: 0;
    width: 210mm !important;
    height: 297mm !important;
    margin: 0 !important;
    padding: 10mm 0mm !important;
    box-shadow: none !important;
    overflow: hidden;
  }

  .no-print,
  .editor-container aside,
  .editor-container > aside {
    display: none !important;
  }
}
</style>
