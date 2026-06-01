<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const { createPost } = usePosts()
const router = useRouter()

// La variable qui va stocker le texte tapé dans le formulaire
const description = ref('')
const isLoading = ref(false)

// La fonction déclenchée quand on clique sur "Publier"
const submitPost = async () => {
  if (!description.value) return
  
  isLoading.value = true
  
  // On prépare les données (plus tard on y ajoutera l'image !)
  const formData = new FormData()
  formData.append('description', description.value)

  // On appelle notre fonction du cerveau (usePosts.ts)
  await createPost(formData)
  
  // Une fois publié, on redirige vers la liste de vos posts
  router.push('/account/posts')
}
</script>

<template>
  <div class="container mx-auto max-w-2xl mt-8 px-4">
    <div class="mb-6">
      <NuxtLink to="/account/posts" class="text-indigo-600 hover:underline font-semibold">
        ← Retour à mes posts
      </NuxtLink>
    </div>

    <div class="bg-white rounded-lg shadow-md p-6">
      <h1 class="text-2xl font-bold text-gray-800 mb-6">Nouveau Post</h1>

      <form @submit.prevent="submitPost">
        <div class="mb-4">
          <label class="block text-gray-700 font-bold mb-2">Que voulez-vous dire ?</label>
          <textarea 
            v-model="description" 
            class="w-full border rounded-lg px-3 py-2 text-gray-700 focus:outline-none focus:border-indigo-500"
            rows="4"
            placeholder="Écrivez votre message ici..."
            required
          ></textarea>
        </div>

        <button 
          type="submit" 
          :disabled="isLoading"
          class="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
        >
          {{ isLoading ? 'Publication en cours...' : 'Publier le post' }}
        </button>
      </form>
    </div>
  </div>
</template>