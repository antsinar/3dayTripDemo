<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '../ui/button'
import type { Day } from '@/types/Day'
import { useActivityStore } from '@/stores/activityStore'
import type { Slot, DayActivities } from '@/types/Day'
import { computed } from 'vue'
import { useLocalStorage } from '@vueuse/core'
const state = useActivityStore()
const props = defineProps<{
  day: Day
}>()
const slotColors = computed(() =>
  useLocalStorage('vueuse-color-scheme', 'light').value === 'light'
    ? { empty: 'bg-green-300', occupied: 'bg-red-300' }
    : { empty: 'bg-green-700', occupied: 'bg-red-700' },
)
const da = computed(() => state.getDayActivities(props.day))
function isActivityStart(da: DayActivities, slot: Slot) {
  return da.activities.filter((a) => a.start_dt === slot.start_dt).pop()
}
</script>
<template>
  <Card class="grid grid-cols-1 gap-4">
    <CardHeader>
      <CardTitle class="text-nowrap">{{ new Date(day.day).toDateString() }}</CardTitle>
    </CardHeader>
    <CardContent>
      <div
        v-for="slot in da?.day.slots"
        :key="slot.start_dt"
        class="grid grid-cols-1 gap-2 border-2 rounded-sm font-semibold p-1"
        :class="slot.empty ? slotColors.empty : slotColors.occupied"
      >
        <div
          v-if="!slot.empty && isActivityStart(da, slot)"
          class="flex gap-2 flex-wrap justify-around items-center rounded-sm basis-0"
        >
          <p class="text-center text-wrap">
            {{ isActivityStart(da, slot)!.activity.name }}
          </p>
          <Button
            class="font-bold"
            @click="state.removeDayActivity(day, isActivityStart(da, slot)!.activity.id)"
            >X</Button
          >
          <!-- TODO: Add activity information on hover -->
        </div>
        <div class="flex justify-center gap-2">
          <p>{{ new Date(slot.start_dt).getHours() }}:00</p>
          <p>&dash;</p>
          <p>{{ new Date(slot.finish_dt).getHours() }}:00</p>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
