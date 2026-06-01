import { ref } from 'vue'

export const usePosts = () => {
  const posts = ref<any[]>([])
  const post = ref<any>(null)

  // 1. On appelle les outils Nuxt TOUT EN HAUT (C'est la règle d'or !)
  const { public: { APP_ENV, WEBAPI_URL, APPAPI_URL } } = useRuntimeConfig()
  const apiUrl = APP_ENV === 'mobile' ? APPAPI_URL : WEBAPI_URL
  
  // On prépare la lecture des cookies dès le chargement
  const tokenCookie = useCookie('token')
  const authCookie = useCookie('auth_token')

  // --- PARTIE PUBLIQUE ---

  const fetchPosts = async () => {
    try {
      const response: any = await $fetch(`${apiUrl}/api/posts`)
      posts.value = response.data 
    } catch (error) {
      console.error("Erreur fetchPosts", error)
    }
  }

  const fetchPost = async (id: number | string) => {
    try {
      const response: any = await $fetch(`${apiUrl}/api/posts/${id}`)
      post.value = response
    } catch (error) {
      console.error("Erreur fetchPost", error)
    }
  }

  // --- PARTIE "MON COMPTE" ---

  const fetchUserPosts = async () => {
    try {
      // Pour les requêtes privées, on ajoute aussi les credentials ici
      const response: any = await $fetch(`${apiUrl}/api/user/posts`, {
        headers: { 'Accept': 'application/json' },
        credentials: 'include'
      })
      posts.value = response.data
    } catch (error) {
      console.error("Erreur fetchUserPosts", error)
    }
  }

  const createPost = async (data: any) => {
    // 2. On lit simplement la valeur du cookie au moment du clic
    const token = tokenCookie.value || authCookie.value;

    try {
      const newPost = await $fetch(`${apiUrl}/api/user/posts`, {
        method: 'POST',
        body: data, // [cite: 278]
        headers: {
          'Accept': 'application/json',
          'Authorization': token ? `Bearer ${token}` : ''
        },
        credentials: 'include'
      })
      
      return newPost
    } catch (error) {
      console.error("Erreur de publication API:", error)
      throw error // Important pour débloquer le bouton en cas d'erreur
    }
  }

  const deletePost = async (id: number | string) => {
    try {
      await $fetch(`${apiUrl}/api/user/posts/${id}`, {
        method: 'DELETE', // [cite: 281]
        headers: { 'Accept': 'application/json' },
        credentials: 'include'
      })
      posts.value = posts.value.filter(p => p.id !== id)
    } catch (error) {
      console.error("Erreur deletePost", error)
    }
  }

  // 4. Modifier un post (Méthode PUT) 
  const updatePost = async (id: number | string, data: any) => {
    try {
      const response = await $fetch(`${apiUrl}/api/user/posts/${id}`, {
        method: 'PUT',
        body: data,
        headers: { 'Accept': 'application/json' },
        credentials: 'include'
      })
      return response
    } catch (error) {
      console.error("Erreur updatePost", error)
    }
  }

  return { 
    posts, 
    post, 
    fetchPosts,
    fetchPost,
    fetchUserPosts,
    createPost,
    deletePost,
    updatePost
  }
}