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
defineEmits(['sortEvent', 'filterEvent'])
</script>

<template>
  <div class="grid grid-cols-1 gap-4">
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
    <form method="get" class="grid grid-cols-1 gap-2" @submit.prevent>
      <div class="flex gap-2">
        <label for="nameFilter" class="text-nowrap">Name Filter</label>
        <input
          type="text"
          name="nameFilter"
          placeholder="Filter by title"
          value=""
          @input="$emit('filterEvent', 'title:'.concat($event.target.value))"
          class="border-2 rounded-sm"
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
      <div class="flex gap-2">
        <label for="costFilter" class="text-nowrap">Cost Filter</label>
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
    </form>
  </div>
</template>
