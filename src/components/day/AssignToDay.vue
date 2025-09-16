<script setup lang="ts">
import { ref, inject, computed, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectValue,
  SelectLabel,
} from '@/components/ui/select'
import { useActivityStore } from '@/stores/activityStore'
import type { Day } from '@/types/Day'

const state = useActivityStore()
const daySelected = ref<Day>(state.days[0])
const activitySelected: number = inject('activitySelected', -1)

const availableStarts = computed(() => {
  if (!daySelected.value) return []
  if (!activitySelected) return []
  return state.activityFitsInDay(daySelected.value!, activitySelected)
})

const startSelected = ref<number>(state.days[0].start_dt)
const startRepr = computed(() => {
  let val = startSelected.value ? new Date(startSelected.value).getHours() + ':00' : '-'
  console.log(val)
  return val
})
watch(availableStarts, () => {
  startSelected.value = availableStarts.value[0]
})
</script>

<template>
  <Popover>
    <PopoverTrigger><slot></slot></PopoverTrigger>
    <PopoverContent class="w-80">
      <div class="grid gap-4">
        <div class="space-y-2">
          <h4 class="font-medium leading-none">Assign to day</h4>
          <p class="text-sm text-muted-foreground">
            Choose in which day you want to assign this activity
          </p>
        </div>
        <div class="grid gap-2">
          <div class="grid grid-cols-3 items-center gap-4">
            <Select
              name="day"
              id="daySelect"
              class="col-span-2"
              @update:model-value="daySelected = state.getDay($event)"
            >
              <SelectLabel>Day</SelectLabel>
              <SelectTrigger>
                <SelectValue :placeholder="new Date(daySelected.day).toDateString()" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem v-for="day in state.days" :key="day.start_dt" :value="day.start_dt">
                    {{ new Date(day.day).toDateString() }}
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <div class="grid grid-cols-3 items-center gap-4">
            <Select
              name="start_dt"
              id="start_dt"
              class="col-span-2"
              @update:model-value="startSelected = new Number($event).valueOf()"
            >
              <SelectLabel>Start Time</SelectLabel>
              <SelectTrigger>
                <SelectValue :placeholder="startRepr" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem
                    v-for="start in availableStarts"
                    :key="start"
                    :value="start"
                    :selected="availableStarts.indexOf(start) === 0"
                  >
                    {{ new Date(start).getHours() }}:00
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          <Button
            @click="
              () => {
                state.addDayActivity(daySelected, activitySelected, startSelected)
              }
            "
            >Assign</Button
          >
        </div>
      </div>
    </PopoverContent>
  </Popover>
</template>
