export enum SortDirectionOption {
  ASC = 'asc',
  DESC = 'desc',
}
export enum SortKeyOption {
  TITLE = 'title',
  COST = 'cost',
}

export type SortMethod = {
  key: SortKeyOption
  direction: SortDirectionOption
}

export const sortOptions: SortMethod[] = [
  { key: SortKeyOption.TITLE, direction: SortDirectionOption.ASC },
  { key: SortKeyOption.TITLE, direction: SortDirectionOption.DESC },
  { key: SortKeyOption.COST, direction: SortDirectionOption.ASC },
  { key: SortKeyOption.COST, direction: SortDirectionOption.DESC },
]
