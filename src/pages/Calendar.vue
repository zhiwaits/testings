<template>
  <div class="prose max-w-none">
    <h2>Calendar</h2>
    <p>This page shows upcoming tasks and deadlines. It's a mock calendar for now.</p>
    <ul class="space-y-3">
      <li v-for="event in calendar" :key="event.id" class="p-3 border rounded">
        <div class="font-semibold">{{ event.name }}</div>
        <p class="text-sm">{{ event.date }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const calendar = [
  { id: 1, name: 'Task Deadline 1', date: '2025-09-20' },
  { id: 2, name: 'Task Deadline 2', date: '2025-09-25' }
];
</script>