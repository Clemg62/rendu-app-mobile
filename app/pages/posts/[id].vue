<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const { post, fetchPost } = usePosts()

onMounted(async () => {
  // On récupère le numéro (ID) écrit dans l'URL (par exemple: 32)
  const postId = route.params.id
  await fetchPost(postId)
})
</script>

<template>
  <div class="container mx-auto max-w-2xl mt-8 px-4">
    <div class="mb-6">
      <NuxtLink to="/posts" class="text-indigo-600 hover:underline font-semibold">
        ← Retour au fil d'actualité
      </NuxtLink>
    </div>

    <div v-if="post">
      <CardPost :post="post" :showLink="false" />
    </div>
    
    <div v-else class="text-center text-gray-500 py-10">
      Chargement du post...
    </div>
  </div>
</template>