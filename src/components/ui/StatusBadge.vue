<script setup lang="ts">
type Status = "assigned" | "ongoing" | "review" | "completed";
const props = defineProps<{ status: Status; class?: string }>();

const map: Record<Status, { label: string; cls: string }> = {
  assigned: { label: "Assigned", cls: "bg-status-assigned text-white" },
  ongoing: { label: "In Progress", cls: "bg-status-ongoing text-white" },
  review: { label: "In Review", cls: "bg-status-review text-white" },
  completed: { label: "Completed", cls: "bg-status-completed text-white" }
};
</script>
<template>
  <span class="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium" :class="[map[props.status].cls, props.class]">
    {{ map[props.status].label }}
  </span>
</template>