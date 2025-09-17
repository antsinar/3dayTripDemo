<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import Button from '@/components/ui/button/Button.vue'
import ActivityFilterPopover from '@/components/activity/ActivityFilterPopover.vue'
defineEmits(['sortEvent', 'filterEvent'])
</script>

<template>
  <ActivityFilterPopover>
    <Select @update:model-value="$emit('sortEvent', $event)">
      <SelectTrigger>
        <SelectValue placeholder="Sort" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="title:asc"> A-Z </SelectItem>
          <SelectItem value="title:desc"> Z-A </SelectItem>
          <SelectItem value="cost:asc"> Low to High </SelectItem>
          <SelectItem value="cost:desc"> High to Low </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
    <form method="get" class="grid grid-cols-1 gap-4" @submit.prevent>
      <div class="grid grid-cols-3 items-center">
        <label for="nameFilter" class="text-nowrap col-span-1">Name Filter</label>
        <div class="col-span-2 flex gap-2 basis-0">
          <input
            type="text"
            name="nameFilter"
            placeholder="Filter by title"
            value=""
            @input="$emit('filterEvent', 'title:'.concat($event.target.value))"
            class="border-2 rounded-sm col-span-2"
          />
          <Button
            type="button"
            @click="
              (event) => {
                event.target.parentNode.querySelector('input').value = ''
                $emit('filterEvent', 'title:'.concat(''))
              }
            "
          >
            Clear
          </Button>
        </div>
      </div>
      <div class="grid grid-cols-3 items-center">
        <label for="costFilter" class="text-nowrap col-span-1">Cost Filter</label>
        <div class="col-span-2 flex gap-2 basis-0">
          <input
            type="range"
            name="costFilter"
            min="0"
            max="250"
            value="0"
            @input="$emit('filterEvent', 'cost:'.concat($event.target.value))"
            class="border-2 rounded-sm"
          />
          <Button
            type="button"
            @click="
              (event) => {
                event.target.parentNode.querySelector('input').value = 0
                $emit('filterEvent', 'cost:'.concat(''))
              }
            "
          >
            Clear
          </Button>
        </div>
      </div>
    </form>
  </ActivityFilterPopover>
</template>
