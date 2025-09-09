import { type Cost, CurrencyOption, type Activity } from './types/Activity'

function parseCost(cost: string): Cost {
  return {
    amount: Number(cost),
    currency: CurrencyOption['€'],
  }
}

export function parseActivity(activityObject: Object): Activity {
  return {
    id: activityObject['id'] || 0,
    name: activityObject['name'] || 'name attribute not found',
    image: activityObject['image'] || null,
    description: activityObject['description'] || null,
    duration: activityObject['duration'] || 0,
    cost: parseCost(activityObject['cost'] || '0.00'),
  } as Activity
}
