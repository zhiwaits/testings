<script setup lang="ts">
import Card from "../components/ui/Card.vue";
import CardHeader from "../components/ui/CardHeader.vue";
import CardTitle from "../components/ui/CardTitle.vue";
import CardContent from "../components/ui/CardContent.vue";
import StatusBadge from "../components/ui/StatusBadge.vue";
import DeadlineBadge from "../components/ui/DeadlineBadge.vue";
import ComplexityBadge from "../components/ui/ComplexityBadge.vue";
import { useTasksStore } from "../stores/tasks";
import { storeToRefs } from "pinia";
import { onMounted } from "vue";

const store = useTasksStore();
const { dueToday, overdue } = storeToRefs(store);
onMounted(() => store.loadMock());
</script>

<template>
  <div class="grid gap-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader><CardTitle>Due Today</CardTitle></CardHeader>
        <CardContent><div class="text-4xl font-bold">{{ dueToday.length }}</div></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Overdue</CardTitle></CardHeader>
        <CardContent><div class="text-4xl font-bold">{{ overdue.length }}</div></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Upcoming</CardTitle></CardHeader>
        <CardContent><div class="text-4xl font-bold">8</div></CardContent>
      </Card>
    </div>

    <Card>
      <CardHeader><CardTitle>Today's Tasks</CardTitle></CardHeader>
      <CardContent>
        <ul class="divide-y">
          <li v-for="t in dueToday" :key="t.id" class="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div class="space-y-1">
              <div class="font-medium">{{ t.title }}</div>
              <div class="flex flex-wrap gap-2">
                <StatusBadge :status="t.status" />
                <DeadlineBadge :deadline="t.deadline || ''" />
                <ComplexityBadge v-if="t.complexity" :level="t.complexity" />
              </div>
            </div>
            <div class="text-sm text-muted-foreground">ID: {{ t.id }}</div>
          </li>
        </ul>
      </CardContent>
    </Card>

    <Card>
      <CardHeader><CardTitle>Overdue</CardTitle></CardHeader>
      <CardContent>
        <ul class="divide-y">
          <li v-for="t in overdue" :key="t.id" class="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div class="space-y-1">
              <div class="font-medium">{{ t.title }}</div>
              <div class="flex flex-wrap gap-2">
                <StatusBadge :status="t.status" />
                <DeadlineBadge :deadline="t.deadline || ''" />
                <ComplexityBadge v-if="t.complexity" :level="t.complexity" />
              </div>
            </div>
            <div class="text-sm text-muted-foreground">ID: {{ t.id }}</div>
          </li>
        </ul>
      </CardContent>
    </Card>
  </div>
</template>