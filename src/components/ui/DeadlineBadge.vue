<script setup lang="ts">
const props = defineProps<{ deadline: string; completed?: boolean; class?: string }>();

function urgency(deadline: string, completed?: boolean) {
  if (completed) return "completed";
  const now = new Date();
  const due = new Date(deadline);
  const diff = (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
  if (diff < 0) return "urgent";
  if (diff <= 1) return "warning";
  if (diff <= 3) return "caution";
  return "normal";
}
const labelMap: Record<string, string> = {
  urgent: "Overdue",
  warning: "Due Soon",
  caution: "Upcoming",
  normal: "Scheduled",
  completed: "Completed"
};
</script>
<template>
  <span class="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium"
        :class="[`bg-deadline-${urgency(props.deadline, props.completed)} text-white`, props.class]">
    {{ labelMap[urgency(props.deadline, props.completed)] }} • {{ new Date(props.deadline).toLocaleDateString() }}
  </span>
</template>