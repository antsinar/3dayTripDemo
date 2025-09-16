<script setup lang="ts">
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { useActivityStore } from '@/stores/activityStore'
const state = useActivityStore()
</script>

<template>
  <Pagination
    v-slot="{ page }"
    :items-per-page="4"
    :total="state.activities.length"
    :default-page="1"
  >
    <PaginationContent v-slot="{ items }">
      <PaginationPrevious />

      <template v-for="(item, index) in items" :key="index">
        <PaginationItem
          v-if="item.type === 'page'"
          :value="item.value"
          :is-active="item.value === page"
        >
          {{ item.value }}
        </PaginationItem>
      </template>

      <PaginationNext />
    </PaginationContent>
  </Pagination>
</template>
