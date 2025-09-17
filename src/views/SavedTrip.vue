<script setup lang="ts">
import { useActivityStore } from '@/stores/activityStore'
import TripOverview from '@/components/trip/TripOverview.vue'
</script>

<template>
  <div class="grid grid-cols-1 gap-8">
    <TripOverview />
  </div>
</template>

<style scoped></style>
