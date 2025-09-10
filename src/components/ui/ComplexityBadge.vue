<script setup lang="ts">
type Level = "low" | "medium" | "high" | "critical";
const props = defineProps<{ level: Level; class?: string }>();
const map: Record<Level, { label: string; cls: string }> = {
  low: { label: "Low", cls: "bg-complexity-low text-white" },
  medium: { label: "Medium", cls: "bg-complexity-medium text-white" },
  high: { label: "High", cls: "bg-complexity-high text-white" },
  critical: { label: "Critical", cls: "bg-complexity-critical text-white" }
};
</script>
<template>
  <span class="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium" :class="[map[props.level].cls, props.class]">
    {{ map[props.level].label }}
  </span>
</template>