<script setup>
import { onMounted } from 'vue'

const { posts, fetchPosts } = usePosts()

onMounted(async () => {
  await fetchPosts()
})
</script>

<template>
  <div class="container mx-auto max-w-2xl mt-8 px-4">
    
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800">Fil d'actualité</h1>
      <NuxtLink to="/" class="text-indigo-600 hover:underline font-semibold">Retour au menu</NuxtLink>
    </div>

    <div v-if="posts.length === 0" class="text-center text-gray-500 italic py-10">
      Aucun post pour le moment...
    </div>

    <CardPost 
      v-for="p in posts" 
      :key="p.id"   
      :post="p" 
    />
    
  </div>
</template>