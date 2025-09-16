<script setup lang="ts">
import navigationBar from '@/components/navigationBar.vue'
import { Toaster } from '@/components/ui/sonner'
import 'vue-sonner/style.css' // vue-sonner v2 requires this import
</script>

<template>
  <main class="grid grid-cols-1 w-full gap-4 place-items-center">
    <Toaster />
    <navigationBar />
    <RouterView />
  </main>
</template>

<style scoped></style>
