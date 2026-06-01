<script setup>
import { onMounted } from 'vue'

// On utilise notre nouvelle fonction dédiée à l'utilisateur connecté !
const { posts, fetchUserPosts } = usePosts()

onMounted(async () => {
  await fetchUserPosts()
})
</script>

<template>
  <div class="container mx-auto max-w-2xl mt-8 px-4">
    <div class="flex justify-between items-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800">Mes Posts</h1>
      <NuxtLink to="/" class="text-indigo-600 hover:underline">Retour au Dashboard</NuxtLink>
    </div>

    <div class="mb-6">
      <NuxtLink to="/account/posts/create" class="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 inline-block">
        + Écrire un nouveau post
      </NuxtLink>
    </div>

    <div v-if="posts && posts.length > 0">
      <NuxtLink v-for="p in posts" :key="p.id" :to="`/account/posts/${p.id}`" class="block mb-4">
        <CardPost :post="p" :showLink="false" class="hover:shadow-lg transition-shadow cursor-pointer" />
      </NuxtLink>
    </div>
    
    <div v-else class="text-center text-gray-500 py-10 italic">
      Vous n'avez pas encore écrit de post...
    </div>
  </div>
</template> 