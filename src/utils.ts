import { type Cost, CurrencyOption, type Activity } from './types/Activity'
import { type SortMethod, SortDirectionOption, SortKeyOption } from './types/Sort'
import { type FilterMethod } from './types/Filter'

function parseCost(cost: string): Cost {
  return {
    amount: Number(cost),
    currency: CurrencyOption.EYRO,
  }
}

export function parseActivity(activityObject: object): Activity {
  return {
    id: activityObject['id'] || 0,
    name: activityObject['name'] || 'name attribute not found',
    image: activityObject['image'] || null,
    description: activityObject['description'] || null,
    duration: activityObject['duration'] || 0,
    cost: parseCost(activityObject['cost'] || '0.00'),
  } as Activity
}

export function parseSortEventValue(eventValue: string): SortMethod {
  const [key, direction] = eventValue.split(':')
  return { key: key as SortKeyOption, direction: direction as SortDirectionOption } as SortMethod
}

export function parseFilterEventValue(eventValue: string): FilterMethod {
  const [key, value] = eventValue.split(':')
  return { filterKey: key as SortKeyOption, filterValue: value }
}
