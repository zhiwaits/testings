<template>
  <aside class="border-r bg-[hsl(var(--sidebar-background))] p-4">
    <div class="text-lg font-semibold mb-4">Menu</div>
    <ul class="space-y-2 text-sm">
      <li><RouterLink to="/" class="hover:underline">Home</RouterLink></li>
      <li><RouterLink to="/dashboard" class="hover:underline">Dashboard</RouterLink></li>
      <li><RouterLink to="/projects" class="hover:underline">Projects</RouterLink></li>
      <li><RouterLink to="/tasks" class="hover:underline">Tasks</RouterLink></li>
      <li><RouterLink to="/reports" class="hover:underline">Reports</RouterLink></li>
      <li><RouterLink to="/calendar" class="hover:underline">Calendar</RouterLink></li>
    </ul>
  </aside>
</template>