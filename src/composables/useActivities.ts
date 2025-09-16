import { ref } from 'vue'
import type { Activity, ActivityJSON } from '../types/Activity'
import { parseActivity } from '../utils'

export function useActivities() {
  const activities: Activity[] = fetch('/possibleActivities.json')
    .then((response) => response.json())
    .then((data) => {
      return data.activities
        .filter((activity) => {
          return activity.duration > 0 && activity.duration < 8
        })
        .map((activity) => parseActivity(activity))
    })
    .catch((error) => console.error('[X] Error fetching the activities file', error))
  return activities
}
