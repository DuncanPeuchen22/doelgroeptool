<template>
  <div>
    <h1>Dashboard</h1>
    <p>Protected area. Only visible when logged in.</p>
    <button @click="logout">Sign out</button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase.js'

const router = useRouter()

async function logout() {
  await signOut(auth)
  router.push({ name: 'Login' })
}
</script>

<style scoped></style>
