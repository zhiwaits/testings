<template>
  <div class="prose max-w-none">
    <h2>Reports</h2>
    <p>This page will list all reports. Data will be pulled from the backend soon.</p>
    <ul class="space-y-3">
      <li v-for="report in reports" :key="report.id" class="p-3 border rounded">
        <div class="font-semibold">{{ report.name }}</div>
        <p class="text-sm">{{ report.details }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const reports = [
  { id: 1, name: 'Monthly Report', details: 'Details for Monthly Report' },
  { id: 2, name: 'Quarterly Report', details: 'Details for Quarterly Report' }
];
</script>