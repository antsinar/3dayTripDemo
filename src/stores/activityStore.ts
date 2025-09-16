import { ref, computed, watch, onMounted } from 'vue'
import { defineStore } from 'pinia'
import type { Day, Slot, DayActivities, BoundedActivity } from '../types/Day'
import type { Activity } from '@/types/Activity'
import { SortKeyOption, SortDirectionOption } from '@/types/Sort'
import type { CostRange } from '@/types/Filter'
import { useActivities } from '@/composables/useActivities'
import { computedAsync } from '@vueuse/core'

function generateHourSlots(start_stamp: number, end_stamp: number): Slot[] {
  const slots: Slot[] = []
  for (let i = start_stamp; i < end_stamp; i += 60 * 60 * 1000) {
    slots.push({ start_dt: i, finish_dt: i + 60 * 60 * 1000, empty: true } as Slot)
  }
  return slots
}

export const useActivityStore = defineStore('activityStore', () => {
  const days = ref<Day[]>([])
  const totalDays = 3

  const sortKey = ref<SortKeyOption>(SortKeyOption.TITLE)
  const sortDirection = ref<SortDirectionOption>(SortDirectionOption.ASC)

  const filterTitleValue = ref<string>('')
  const filterCostValue = ref<CostRange>({ minValue: 0, maxValue: 255 })

  const activities = computedAsync<Activity[]>(async () => await useActivities(), [])

  const remainingActivities = ref<Activity[]>(activities.value)

  const filteredActivities = computed<Activity[]>(() => {
    if (!remainingActivities.value) return []
    return remainingActivities.value?.filter((activity) => {
      return (
        activity.name.toLowerCase().includes(filterTitleValue.value.toLowerCase()) &&
        activity.cost.amount >= filterCostValue.value.minValue &&
        activity.cost.amount <= filterCostValue.value.maxValue
      )
    })
  })
  const sortedActivities = computed(() => sortActivities(sortKey.value, sortDirection.value))

  const dayActivities = ref<DayActivities[]>([])
  for (let i = 0; i < totalDays; i++) {
    const targetDate = new Date()
    let dayObject: Day = {
      day: targetDate.setDate(targetDate.getDate() + i),
      start_dt: targetDate.setHours(7, 0, 0, 0),
      finish_dt: targetDate.setHours(20, 0, 0, 0),
      slots: [],
    }
    dayObject.slots = generateHourSlots(dayObject.start_dt, dayObject.finish_dt)
    days.value.push(dayObject)
  }
  dayActivities.value = days.value.map((day) => {
    return { day: day, activities: [] }
  })

  // calculate the remaining activities after activity assignment
  function getRemainingActivities(): Activity[] {
    console.log('recalculating remaining activities...')
    return activities.value?.filter((activity) => {
      return findDayActivity(activity.id) === -1
    })
  }

  // sort filtered activities based on key and direction
  function sortActivities(key: SortKeyOption, direction: SortDirectionOption): Activity[] {
    if (!filteredActivities.value) return []
    switch (key) {
      case SortKeyOption.COST:
        return [...filteredActivities.value].sort((a, b) => {
          if (direction === SortDirectionOption.ASC) {
            return a.cost.amount - b.cost.amount
          }
          return b.cost.amount - a.cost.amount
        })
      case SortKeyOption.TITLE:
        return [...filteredActivities.value].sort((a, b) => {
          if (direction === SortDirectionOption.ASC) {
            return a.name.localeCompare(b.name)
          }
          return b.name.localeCompare(a.name)
        })
      default:
        return filteredActivities.value
    }
  }

  function getDay(start_dt: number): Day | null {
    let d =
      days.value.filter((day) => {
        return day.start_dt === start_dt
      })[0] || null
    return d
  }

  // return the activity object for a given id
  function getActivity(id: number): Activity | null {
    return (
      activities.value?.filter((activity) => {
        return activity.id === id
      })[0] || null
    )
  }

  // return the dayActivities object for a given day
  function getDayActivities(day: Day): DayActivities | null {
    return (
      dayActivities.value.filter((da) => {
        return da.day.day === day.day
      })[0] || null
    )
  }

  // return the dayActivities object if the activity is present there
  function findDayActivity(activityId: number): number {
    let index = -1
    for (const obj of dayActivities.value) {
      index = obj.activities.findIndex((activity) => activity.activity.id === activityId)
      if (index > -1) {
        return index
      }
    }
    return index
  }

  // change the time slot state if an activity is present within its frame
  function slotsOccupied(dayActivities: DayActivities) {
    dayActivities.activities.forEach((activity) => {
      const start_dt = activity.start_dt
      const finish_dt = activity.start_dt + activity.activity.duration * 60 * 60 * 1000
      dayActivities.day.slots.forEach((slot) => {
        if (slot.start_dt >= start_dt && slot.finish_dt <= finish_dt) {
          slot.empty = false
        }
      })
    })
  }

  function freeSlots(day: Day, boundedActivity: BoundedActivity) {
    const da = getDayActivities(day)
    const finish_dt = boundedActivity.start_dt + boundedActivity.activity.duration * 60 * 60 * 1000
    da?.day.slots.forEach((slot) => {
      if (slot.start_dt >= boundedActivity.start_dt && slot.finish_dt <= finish_dt) {
        slot.empty = true
      }
    })
  }

  // get the starting slots that enables the activity to fit within a day, if any
  function activityFitsInDay(day: Day, activityId: number): number[] {
    if (findDayActivity(activityId) > -1) return []
    const activity = getActivity(activityId)
    if (!activity) return []
    let availableSlots: Slot[] = []
    let count = 0
    day.slots.forEach((slot) => {
      if (slot.empty) {
        count++
        if (count >= activity.duration) {
          // push the last slot into the array
          availableSlots.push(slot)
        }
      } else {
        count = 0
      }
    })
    return availableSlots.map((slot) => {
      return slot.finish_dt - activity.duration * 60 * 60 * 1000
    })
  }

  function moveDayActivity(day: Day, activityId: number, start_dt: number) {}

  function removeDayActivity(day: Day, activityId: number) {
    const da = getDayActivities(day)
    const index = da?.activities.findIndex((activity) => activity.activity.id === activityId)
    if (index! > -1) {
      const boundedActivity = da?.activities.splice(index!, 1).pop()
      freeSlots(day, boundedActivity!)
    }
  }

  function saveDayActivities() {
    localStorage.setItem('dayActivities', JSON.stringify(dayActivities.value))
    days.value = dayActivities.value.map((da) => da.day)
  }

  function loadDayActivities() {
    const da = localStorage.getItem('dayActivities')
    if (da) {
      dayActivities.value = JSON.parse(da)
    }
    days.value = dayActivities.value.map((da) => da.day)
  }

  function resetDayActivities() {
    dayActivities.value = days.value.map((day) => {
      day.slots = generateHourSlots(day.start_dt, day.finish_dt)
      return {
        day: day,
        activities: [],
      }
    })
    saveDayActivities()
  }

  function pushBoundedActivity(dayActivities: DayActivities, boundedActivity: BoundedActivity) {
    if (!dayActivities.activities) dayActivities.activities = []
    if (
      new Date(dayActivities.day.start_dt).getDay() !== new Date(boundedActivity.start_dt).getDay()
    )
      return
    dayActivities.activities.push(boundedActivity)
    slotsOccupied(dayActivities)
  }

  function addDayActivity(day: Day, activityId: number, start_dt: number) {
    const boundedActivity: BoundedActivity = {
      activity: getActivity(activityId)!,
      start_dt: start_dt,
    } as BoundedActivity
    const da = getDayActivities(day)
    pushBoundedActivity(da, boundedActivity)
  }

  watch(
    [dayActivities, activities],
    () => {
      remainingActivities.value = getRemainingActivities()
    },
    { deep: true },
  )

  onMounted(() => {
    if (localStorage.getItem('dayActivities')) {
      loadDayActivities()
      days.value = dayActivities.value.map((da) => da.day)
    }
  })

  return {
    days,
    getDay,
    activities,
    sortedActivities,
    filteredActivities,
    filterTitleValue,
    filterCostValue,
    remainingActivities,
    sortKey,
    sortDirection,
    dayActivities,
    addDayActivity,
    activityFitsInDay,
    getDayActivities,
    removeDayActivity,
    saveDayActivities,
    loadDayActivities,
    resetDayActivities,
  }
})
