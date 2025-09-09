<script setup lang="ts">
import { useColorMode } from '@vueuse/core'
import { Switch } from './ui/switch'

const mode = useColorMode()
</script>

<template>
  <Switch :modelValue="mode === 'dark'" @update:modelValue="mode = $event ? 'dark' : 'light'" />
</template>
