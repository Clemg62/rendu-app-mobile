<script setup>
import { onMounted } from 'vue'

// On force l'application à aller directement sur les annonces pour esquiver le login
onMounted(() => {
  navigateTo('/ads')
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>