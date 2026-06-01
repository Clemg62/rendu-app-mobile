<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-indigo-600 p-4 text-white flex justify-between shadow-md">
      <div class="font-bold text-lg">App Mobile</div>
      <div class="flex gap-4">
        <NuxtLink to="/" class="hover:underline">Accueil</NuxtLink>
        <NuxtLink to="/account" class="hover:underline">Mon compte</NuxtLink>
      </div>
    </nav>

    <main class="p-4">
      <slot /> 
    </main>
  </div>
</template>