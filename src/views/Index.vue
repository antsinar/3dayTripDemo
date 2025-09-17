<script setup lang="ts">
import { useActivityStore } from '@/stores/activityStore'
import ActivityCard from '@/components/activity/ActivityCard.vue'
import ActivityContainer from '@/components/activity/ActivityContainer.vue'
import ActivityFilter from '@/components/activity/ActivityFilter.vue'
import { onMounted } from 'vue'
import Button from '@/components/ui/button/Button.vue'
import DayContainer from '@/components/day/DayContainer.vue'
import DayCard from '@/components/day/DayCard.vue'
import { parseSortEventValue, parseFilterEventValue } from '@/utils.ts'
import { SortKeyOption } from '@/types/Sort'
import { toast } from 'vue-sonner'
import AssignToDay from '@/components/day/AssignToDay.vue'

const state = useActivityStore()

function saveTrip() {
  state.saveDayActivities()
  toast.success('Trip data saved!')
}

function clearTrip() {
  state.resetDayActivities()
  toast.success('Trip data cleared!')
}

onMounted(() => {})
</script>

<template>
  <div class="grid grid-cols-1 gap-8">
    <div class="px-4 w-full flex justify-around items-center">
      <h1 class="text-2xl">Welcome Traveller!</h1>
      <div class="flex gap-2">
        <Button @click="saveTrip">Save Trip</Button>
        <Button @click="clearTrip">Clear Trip</Button>
      </div>
    </div>
    <DayContainer>
      <template v-slot:daysSlot>
        <div v-for="day in state.days" :key="day.day">
          <DayCard :day="day" />
        </div>
      </template>
    </DayContainer>
    <ActivityContainer>
      <template v-slot:filterSlot>
        <ActivityFilter
          @sortEvent="
            (value) => {
              const { key, direction } = parseSortEventValue(value)
              ;((state.sortKey = key), (state.sortDirection = direction))
            }
          "
          @filterEvent="
            (value) => {
              const { filterKey, filterValue } = parseFilterEventValue(value)
              switch (filterKey) {
                case SortKeyOption.COST:
                  state.filterCostValue.minValue = new Number(filterValue).valueOf()
                  break
                case SortKeyOption.TITLE:
                  state.filterTitleValue = filterValue
                  break
                default:
                  return
              }
            }
          "
        />
      </template>
      <template v-slot:activitySlot>
        <div v-for="activity in state.sortedActivities" :key="activity.id">
          <ActivityCard :activity="activity">
            <AssignToDay>
              <Button>Add to Trip</Button>
            </AssignToDay>
          </ActivityCard>
        </div>
      </template>
      <template v-slot:paginationSlot>
        <!-- TODO: Add pagination -->
      </template>
    </ActivityContainer>
  </div>
</template>
