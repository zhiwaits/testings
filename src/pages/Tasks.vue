<script setup lang="ts">
import { computed, onMounted } from "vue";
import { useTasksStore } from "../stores/tasks";
import StatusBadge from "../components/ui/StatusBadge.vue";
import DeadlineBadge from "../components/ui/DeadlineBadge.vue";
import ComplexityBadge from "../components/ui/ComplexityBadge.vue";

const store = useTasksStore();
onMounted(() => store.loadMock());

const columns = [
  { key: "assigned", title: "Assigned" },
  { key: "ongoing", title: "In Progress" },
  { key: "review", title: "In Review" },
  { key: "completed", title: "Completed" }
] as const;

const grouped = computed(() => {
  const res: Record<string, typeof store.tasks> = { assigned: [], ongoing: [], review: [], completed: [] } as any;
  for (const t of store.tasks) res[t.status].push(t);
  return res;
});
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <div v-for="col in columns" :key="col.key" class="rounded-lg border bg-card">
      <div class="p-3 border-b font-semibold">{{ col.title }}</div>
      <ul class="p-3 space-y-3">
        <li v-for="t in grouped[col.key]" :key="t.id" class="rounded-lg border p-3 bg-background">
          <div class="font-medium">{{ t.title }}</div>
          <div class="mt-2 flex flex-wrap gap-2">
            <StatusBadge :status="t.status" />
            <DeadlineBadge v-if="t.deadline" :deadline="t.deadline" />
            <ComplexityBadge v-if="t.complexity" :level="t.complexity" />
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>