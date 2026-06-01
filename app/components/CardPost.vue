<script setup>
import { Share } from '@capacitor/share'

const props = defineProps({
  post: { type: Object, required: true },
  showLink: { type: Boolean, default: true }
})

const sharePost = async () => {
  const shareData = {
    title: `Post de ${props.post.user?.firstname || 'Auteur'}`, 
    text: props.post.description, // [cite: 338]
    url: `http://localhost:3000/posts/${props.post.id}` 
  }

  try {
    if (navigator.share) {
      await navigator.share(shareData)
    } else {
      // Pour le mobile (Capacitor)
      await Share.share(shareData)
    }
  } catch (error) {
    console.log("Erreur de partage :", error) // [cite: 340]
  }
}
</script>

<template>
  <div class="bg-white p-5 rounded-lg shadow-md mb-5 border border-gray-100">
    
    <div class="font-bold text-lg mb-2 text-indigo-600">
      {{ post.user?.firstname }} {{ post.user?.lastname }}
    </div>
    
    <p class="text-gray-800 mb-4">{{ post.description }}</p>
    
    <div v-if="post.image" class="mb-4">
      <img :src="`${apiUrl}/storage/${post.image}`" alt="Image du post" class="rounded-md max-w-full h-auto" />
    </div>

    <div v-if="showLink" class="mt-4 pt-4 border-t border-gray-100">
      <NuxtLink :to="'/posts/' + post.id" class="text-indigo-500 font-semibold hover:text-indigo-700">
        Voir le post complet →
      </NuxtLink>
    </div>

    <div class="mt-4 border-t pt-2">
      <button @click.prevent="sharePost" class="text-blue-500 hover:text-blue-700 font-semibold text-sm flex items-center gap-1">
        Partager
      </button>
    </div>
    
  </div>
</template>