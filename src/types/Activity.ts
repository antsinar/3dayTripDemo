export type ActivityJSON = {
  activities: Activity[]
}

export type Activity = {
  id: number
  name: string
  image: string | null
  description: string | null
  duration: number
  cost: Cost
}

export type Cost = {
  amount: number
  currency: CurrencyOption
}

export enum CurrencyOption {
  EYRO = '€',
}
