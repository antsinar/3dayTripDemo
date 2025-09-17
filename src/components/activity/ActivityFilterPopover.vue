<script setup lang="ts">
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover'
import Button from '@/components/ui/button/Button.vue'
</script>

<template>
  <Popover>
    <PopoverTrigger><Button class="font-bold">Sort & Filter</Button></PopoverTrigger>
    <PopoverContent class="w-fit grid gris-cols-1 gap-4 place-items-start">
      <slot></slot>
    </PopoverContent>
  </Popover>
</template>
