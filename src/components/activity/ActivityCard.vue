<script setup lang="ts">
import {
  Card,
  CardAction,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import type { Activity } from '@/types/Activity'
import Button from '@/components/ui/button/Button.vue'
import AssignToDay from '@/components/day/AssignToDay.vue'
import { provide } from 'vue'

const props = defineProps<{
  activity: Activity
}>()

provide('activitySelected', props.activity.id)
</script>

<template>
  <Card class="grid grid-cols-1 gap-4">
    <CardHeader>
      <CardTitle>{{ activity.name }}</CardTitle>
      <CardDescription>{{ activity.description }}</CardDescription>
    </CardHeader>
    <CardContent>
      <p>Duration: {{ activity.duration }} hours</p>
      <p>Cost: {{ activity.cost.amount }}{{ activity.cost.currency ? '€' : '[currency]' }}</p>
    </CardContent>
    <CardFooter>
      <CardAction>
        <AssignToDay>
          <Button>Add to Trip</Button>
        </AssignToDay>
      </CardAction>
    </CardFooter>
  </Card>
</template>
