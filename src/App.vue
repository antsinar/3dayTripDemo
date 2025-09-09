<script setup lang="ts">
import navigationBar from '@/components/navigationBar.vue'
import { ref, onMounted, provide } from 'vue'
import { parseActivity } from './utils'
import type { Activity } from './types/Activity'
import type { ActivityJSON } from './types/Activity'
import { computedAsync, useFetch } from '@vueuse/core'

const activities = ref<Activity[]>([])

onMounted(() => {
  activities.value = computedAsync(async () => {
    const { data, error } = await useFetch('http://localhost:5173/possibleActivities.json', {})

    if (error.value) {
      console.error('[X] Error fetching the activities file', error.value)
      return Promise.reject(error.value)
    }
    return (JSON.parse(data.value) as ActivityJSON).activities
      .filter((activity) => {
        return activity.duration > 0 && activity.duration < 8
      })
      .map((activity) => parseActivity(activity))
  })
  provide('activities', activities)
})
</script>

<template>
  <main class="grid grid-cols-1 w-full gap-4 place-items-center">
    <navigationBar />
    <RouterView />
  </main>
</template>

<style scoped></style>
