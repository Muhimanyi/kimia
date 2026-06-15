const fs = require('fs');

const src = fs.readFileSync('src/components/tables/basic-tables/EntreprisesTables.vue', 'utf8');

const templateMatch = src.match(/<template>([\s\S]*?)<\/template>/);
if (!templateMatch) {
  console.log('No template found');
  process.exit(1);
}
let templateContent = templateMatch[1];

const modalIndex = templateContent.indexOf('<Modal');
let tablePart = templateContent;
let modalPart = '';

if (modalIndex !== -1) {
  tablePart = templateContent.substring(0, modalIndex);
  modalPart = templateContent.substring(modalIndex);
}

const outContent = `<template>
  <AdminLayout>
    <PageBreadcrumb :pageTitle="currentPageTitle" />
    <div class="space-y-5 sm:space-y-6">
      <ComponentCard title="Liste des Entreprises">
        <div class="p-4">
${tablePart}
        </div>
      </ComponentCard>
    </div>
${modalPart}
  </AdminLayout>
</template>

<script setup>
import { ref } from "vue";
import PageBreadcrumb from "@/components/common/PageBreadcrumb.vue";
import AdminLayout from "@/components/layout/AdminLayout.vue";
import ComponentCard from "@/components/common/ComponentCard.vue";
import Modal from "@/components/profile/Modal.vue";
import Button from "@/components/ui/Button.vue";

const currentPageTitle = ref("Entreprises");

const isProfileInfoModal = ref(false)
const newCAI = ref('')
const newCAV = ref('')
const newCVV = ref('')
const newCVI = ref('')
const newDO = ref('')
const newVar = ref('')
const newVC = ref('')
const newVT = ref('')
const createDomaine = ref(false)
const domaineA = ref(['domaine 1', 'domaine 2', 'domaine 3'])
const entreprises = ref([
  {
    path: '/Entreprises/32',
    name: 'Mulose',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    siege: 'Goma Nord-kivu',
    succursales: 'Beni Nord-Kivu',
    contacts: ['mulose@gmail.com', '0990844336', 'mulose.org'],
    status: 'Pending',
  },
  {
    path: '/Entreprises/32',
    name: 'Mulose',
    role: 'Logistic',
    avatar: '/images/user/user-17.jpg',
    nomination: 'Mulose Entrentement',
    siege: 'Goma Nord-kivu',
    succursales: 'Beni Nord-Kivu',
    contacts: ['mulose@gmail.com', '0990844336', 'mulose.org'],
    status: 'Pending',
  },
])

const information = ref({
  domaine: ['domaine 1', 'domaine 2'],
  conditionA: [
    { documentation: 'doc' },
  ],
  conditionV: [{ documentation: 'doc' }],
  variable: [
    { variable: 'Qualite', Text: 'Pas mal comme qualite', Cote: '5' },
    { variable: 'Qualite', Text: 'Pas mal comme qualite', Cote: '5' },
  ],
})

function addCA() {
  information.value.conditionA.push({ [newCAI.value]: newCAV.value })
}

function addVa() {
  information.value.variable.push({ variable: newVar.value, Text: newVT.value, Cote: newVC.value })
}
function addCV() {
  information.value.conditionV.push({ [newCVI.value]: newCVV.value })
}
function addDO() {
  information.value.domaine.push(newDO.value)
}

function deleteCA(index) {
  information.value.conditionA.splice(index, 1)
}
function deleteCV(index) {
  information.value.conditionV.splice(index, 1)
}
function deleteDo(co) {
  information.value.domaine = information.value.domaine.filter((c) => c != co)
}
function saveProfile() {
  isProfileInfoModal.value = false;
}
</script>`;

fs.mkdirSync('src/views/Marketing', { recursive: true });
fs.writeFileSync('src/views/Marketing/Entreprises.vue', outContent, 'utf8');
console.log('SUCCESS');
