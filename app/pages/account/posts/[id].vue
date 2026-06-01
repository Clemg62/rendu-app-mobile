<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useNotifications } from '~/composables/useNotifications'
import { useAuth } from '~/composables/useAuth' 

const { sendNotification } = useNotifications()
const { user } = useAuth() 
const route = useRoute()
const router = useRouter()
const { post, fetchPost, deletePost, updatePost } = usePosts() 

const currentMode = ref('view')

onMounted(async () => {
  await fetchPost(route.params.id)
})

const handleDelete = async () => {
  if (confirm("Supprimer ce post ?")) {
    await deletePost(route.params.id)
    router.push('/account/posts')
  }
}

// Fonction pour sauvegarder les modifications
const handleSave = async () => {
  await updatePost(post.value.id, { description: post.value.description })
  currentMode.value = 'view' // On repasse en mode lecture après sauvegarde
}
</script>

<template>
  <div class="container mx-auto max-w-2xl mt-8 px-4">
    <NuxtLink to="/account/posts" class="text-indigo-600 hover:underline font-semibold mb-6 inline-block">← Retour</NuxtLink>

    <div v-if="post">
      <PostDetail :post="post" :mode="currentMode" />

      <div class="mt-4 flex gap-4">
        <button v-if="currentMode === 'view'" @click="currentMode = 'edit'" class="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
          Modifier
        </button>
        <button v-else @click="handleSave" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Enregistrer
        </button>

        <button @click="handleDelete" class="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
          Supprimer
        </button>
      </div>
    </div>
  </div>
</template>