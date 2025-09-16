import type { Activity } from './Activity'

export type Slot = {
  start_dt: number
  finish_dt: number
  empty: boolean
}

export type Day = {
  day: number
  start_dt: number
  finish_dt: number
  slots: Slot[]
}

export type BoundedActivity = {
  activity: Activity
  start_dt: number
}

export type DayActivities = {
  day: Day
  activities: BoundedActivity[]
}

export type Schedule = {
  dayActivities: DayActivities[]
}
