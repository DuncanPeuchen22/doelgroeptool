<template>
  <div class="login">
    <h2>Login</h2>
    <form @submit.prevent="onLogin">
      <label>
        Email
        <input v-model="email" type="email" required />
      </label>
      <label>
        Password
        <input v-model="password" type="password" required />
      </label>
      <div style="margin-top:8px">
        <button type="submit">Sign In</button>
        <button type="button" @click="onRegister">Create account</button>
      </div>
    </form>
    <p v-if="error" style="color:red">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase.js'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

async function onLogin() {
  error.value = ''
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push({ name: 'Dashboard' })
  } catch (e: any) {
    error.value = e?.message || 'Login failed'
  }
}

async function onRegister() {
  error.value = ''
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value)
    router.push({ name: 'Dashboard' })
  } catch (e: any) {
    error.value = e?.message || 'Registration failed'
  }
}
</script>

<style scoped>
label { display: block; margin-bottom: 8px }
input { display: block; padding: 6px; width: 240px }
button { margin-right: 8px }
</style>
