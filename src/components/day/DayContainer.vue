<script setup lang="ts">
import { useActivityStore } from '@/stores/activityStore'
</script>

<template>
  <div class="grid sm:grid-cols-3 grid-cols-1 gap-2 overflow-x-scroll">
    <slot name="daysSlot"> </slot>
  </div>
</template>
