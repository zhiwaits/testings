<template>
  <div class="prose max-w-none">
    <h2>Projects</h2>
    <p>This page will list all of the projects in the task board. It will be connected to a real API soon.</p>
    <ul class="space-y-3">
      <li v-for="project in projects" :key="project.id" class="p-3 border rounded">
        <div class="font-semibold">{{ project.name }}</div>
        <p class="text-sm">{{ project.description }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const projects = [
  { id: 1, name: 'Project 1', description: 'Description for Project 1' },
  { id: 2, name: 'Project 2', description: 'Description for Project 2' },
  { id: 3, name: 'Project 3', description: 'Description for Project 3' }
];
</script>