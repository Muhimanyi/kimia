<template>
  <admin-layout>
    <div class="my-2"><recent-orders /></div>
  </admin-layout>
</template>

<script>
import AdminLayout from '../components/layout/AdminLayout.vue'
import RecentOrders from '../components/ecommerce/VentesTable.vue'

export default {
  components: {
    AdminLayout,
    RecentOrders,
  },
  name: 'Ventes',
}
</script>
