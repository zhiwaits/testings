<template>
  <header class="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
    <div class="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
      <h1 class="text-xl font-semibold">Proactive Task Board</h1>
      <nav class="space-x-4 text-sm">
        <RouterLink to="/dashboard" class="hover:underline">Dashboard</RouterLink>
        <RouterLink to="/projects" class="hover:underline">Projects</RouterLink>
        <RouterLink to="/tasks" class="hover:underline">Tasks</RouterLink>
        <RouterLink to="/reports" class="hover:underline">Reports</RouterLink>
        <RouterLink to="/calendar" class="hover:underline">Calendar</RouterLink>
      </nav>
    </div>
  </header>
</template>