<script setup>
import { ref } from 'vue'
import { Share } from '@capacitor/share'
import { useNotifications } from '~/composables/useNotifications'

const props = defineProps({
  post: { type: Object, required: true },
  mode: { type: String, default: 'view' }
})

const { sendNotification } = useNotifications()

const likePost = async () => {
  await sendNotification(
    'Nouveau like ❤️',
    'Quelqu\'un a aimé votre post !'
  )
}

const showCommentInput = ref(false) 
const newComment = ref('') 

const submitComment = async () => {
  if (newComment.value.trim() === '') return 

  await sendNotification(
    'Nouveau commentaire 💬',
    `Nouveau message : "${newComment.value}"`
  )
  
  newComment.value = ''
  showCommentInput.value = false
}

const sharePost = async () => {
  const shareData = {
    title: `Post de ${props.post.user?.firstname || 'Auteur'}`,
    text: props.post.description,
    url: `http://localhost:3000/posts/${props.post.id}`
  }

  try {
    if (navigator.share) {
      await navigator.share(shareData)
    } else {
      await Share.share(shareData)
    }
  } catch (error) {
    console.log("Erreur de partage :", error)
  }
}
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md mb-4">
    <div v-if="mode === 'view'">
      <p class="text-gray-800">{{ post.description }}</p>
      
      <div class="flex flex-wrap gap-4 mt-4 items-center">
        <button @click="sharePost" class="text-blue-500 hover:underline font-medium">
          Partager
        </button>

        <button @click="likePost" class="text-pink-500 hover:underline font-medium">
          ❤️ Liker
        </button>

        <button @click="showCommentInput = !showCommentInput" class="text-green-500 hover:underline font-medium">
          💬 Commenter
        </button>
      </div>

      <div v-if="showCommentInput" class="mt-4 flex gap-2">
        <input 
          v-model="newComment" 
          type="text" 
          placeholder="Écrivez votre commentaire..." 
          class="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:border-green-500"
        />
        <button @click="submitComment" class="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition">
          Envoyer
        </button>
      </div>

    </div>
    
    <div v-else>
      <textarea v-model="post.description" class="w-full border p-2 rounded-md"></textarea>
    </div>
  </div>
</template>