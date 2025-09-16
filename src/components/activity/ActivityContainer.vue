<script setup lang="ts"></script>

<template>
  <div class="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <h3 class="text-xl">Available Activities</h3>
    </div>
    <slot name="filterSlot"></slot>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
    <slot name="activitySlot"> </slot>
  </div>
  <div class="">
    <slot name="paginationSlot"> </slot>
  </div>
</template>
