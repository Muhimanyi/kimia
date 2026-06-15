<template>
  <admin-layout>
    <div class="space-y-2 m-0">
      <monthly-target />
      <recent-order />
    </div>
  </admin-layout>
</template>

<script>
import AdminLayout from '../components/layout/AdminLayout.vue'
import EcommerceMetrics from '../components/ecommerce/EcommerceMetrics.vue'
import MonthlyTarget from '../components/ecommerce/MonthlySale.vue'
import RecentOrder from '../components/ecommerce/RecentOrders.vue'
export default {
  components: {
    AdminLayout,
    EcommerceMetrics,
    MonthlyTarget,
    RecentOrder,
  },
  name: 'Ventes',
}
</script>
