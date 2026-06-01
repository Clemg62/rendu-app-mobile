<script setup>

const { user, logout } = useAuth()


</script>


<template>
  <div>
    <h1>Dashboard</h1>


    <div v-if="user">
      <p>Bienvenue {{ user.firstname }}</p>
    </div>


    <nav>
      <ul>
        <li><NuxtLink to="/account">Mon compte</NuxtLink></li>
      </ul>
    </nav>
    <NuxtLink to="/posts" style="display: block; margin-top: 15px; color: blue; text-decoration: underline;">
  Voir le fil d'actualité 
    </NuxtLink>
    <NuxtLink to="/account/posts" style="display: block; margin-top: 15px; color: green; text-decoration: underline;">
  Gérer mes posts personnels 
    </NuxtLink>
    <NuxtLink to="/ads" style="display: block; margin-top: 30px; margin-bottom: 30px; color: red; font-weight: bold; font-size: 20px; text-decoration: underline;">
      Voir les Annonces Géolocalisées
    </NuxtLink>
    <NuxtLink to="/map" class="text-blue-600 font-bold underline mt-4 block">
  Voir la Carte Interactive
</NuxtLink>
    <button @click="logout()">Logout</button>
  </div>
</template>