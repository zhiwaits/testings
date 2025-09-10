<script setup lang="ts">
import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";
</script>

<template>
  <div class="min-h-screen grid grid-cols-[260px_1fr]">
    <Sidebar />
    <div class="flex flex-col">
      <Navbar />
      <main class="p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>