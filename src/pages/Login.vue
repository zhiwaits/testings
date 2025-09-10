<template>
  <div class="prose max-w-none">
    <h2>Login</h2>
    <form @submit.prevent="submitLogin" class="space-y-4">
      <div>
        <label for="username" class="block">Username</label>
        <input type="text" id="username" v-model="username" class="input" required />
      </div>
      <div>
        <label for="password" class="block">Password</label>
        <input type="password" id="password" v-model="password" class="input" required />
      </div>
      <button type="submit" class="btn">Login</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const username = ref("");
const password = ref("");

function submitLogin() {
  console.log("Logging in:", username.value, password.value);
  // Here you can call an API to authenticate the user
}
</script>