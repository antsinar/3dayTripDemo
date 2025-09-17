<script setup lang="ts">
import { useActivityStore } from '@/stores/activityStore'
import { computed } from 'vue'
import type { Day } from '@/types/Day'
import ActivityCard from '@/components/activity/ActivityCard.vue'
import ActivityContainer from '@/components/activity/ActivityContainer.vue'
import Button from '@/components/ui/button/Button.vue'
import { toast } from 'vue-sonner'

const state = useActivityStore()
const totalCost = computed(() =>
  state.days.reduce((acc, day) => acc + totalDayCost(day.start_dt), 0),
)
const totalActivities = computed(() => {
  return state.days.reduce((acc, day) => acc + state.getDayActivities(day)?.activities.length, 0)
})
function totalDayCost(dayStamp: number) {
  const day: Day | null = state.getDay(dayStamp)
  if (!day) return 0
  return state
    .getDayActivities(day)
    ?.activities.reduce((acc, activity) => acc + activity.activity.cost.amount, 0)
}
</script>

<template>
  <div id="information">
    <div class="grid grid-cols-1 gap-4">
      <div class="flex justify-between">
        <h1 class="text-3xl">Trip Overview</h1>
        <Button
          @click="
            () => {
              state.resetDayActivities()
              toast.success('Trip data cleared!')
            }
          "
          >Clear Trip</Button
        >
      </div>
      <div class="grid grid-cols-6 gap-4 place-items-start">
        <p>Duration:</p>
        <div class="flex gap-2 col-span-5">
          <p>From {{ new Date(state.days[0].day).toDateString() }}</p>
          <p>To {{ new Date(state.days[state.days.length - 1].day).toDateString() }}</p>
        </div>
      </div>
      <div class="grid grid-cols-6 gap-4 place-items-start">
        <p>Total Cost:</p>
        <div class="col-span-5">
          <p>{{ totalCost }}€</p>
        </div>
      </div>
      <div class="grid grid-cols-6 gap-4 place-items-start">
        <p>Total Activities:</p>
        <div class="col-span-5">
          <p>{{ totalActivities }}</p>
        </div>
      </div>
    </div>
  </div>
  <div id="breakdown" class="grid grid-cols-1 gap-4">
    <h1 class="text-3xl">Per day Breakdown</h1>
    <div v-for="day in state.days" :key="day.day">
      <h2 class="text-2xl">{{ new Date(day.day).toDateString() }}</h2>
      <div class="grid grid-cols-4 gap-4">
        <div
          v-for="activity in state.getDayActivities(day)?.activities"
          :key="activity.activity.id"
        >
          <p class="py-4 text-lg">Starting @ {{ new Date(activity.start_dt).getHours() }}:00</p>
          <ActivityCard :activity="activity.activity" />
        </div>
      </div>
    </div>
  </div>
</template>
