<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-4">Annonces autour de moi 📍</h1>

    <div v-if="pending">Recherche de votre position et des annonces...</div>
    
    <div v-else-if="error" class="text-red-500">
      Impossible de charger les annonces. Avez-vous autorisé le GPS ?
    </div>

    <div v-else class="space-y-4">
      <div v-for="ad in ads" :key="ad.id" class="border p-4 rounded-lg shadow-sm bg-white">
        <h2 class="text-xl font-semibold">{{ ad.title }}</h2>
        <p class="text-gray-600">{{ ad.description }}</p>
        
        <div class="mt-2 text-sm text-blue-600 font-bold">
          📍 {{ ad.city }} - à {{ Math.round(ad.distance) }} km
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Geolocation } from '@capacitor/geolocation';

const ads = ref([]);
const pending = ref(true);
const error = ref(false);

onMounted(async () => {
  let lat = 43.627; 
  let lng = 7.098;

  try {
    await Geolocation.requestPermissions();
    
    const position = await Geolocation.getCurrentPosition({
      timeout: 5000,
      enableHighAccuracy: false
    });
    lat = position.coords.latitude;
    lng = position.coords.longitude;
    console.log("GPS trouvé !");
  } catch (e) {
    console.warn("GPS lent ou capricieux, utilisation de Biot !");
  }

  try {
    const response = await $fetch(`http://10.0.2.2:8000/api/ads?lat=${lat}&lng=${lng}`);
    
    ads.value = response.data ? response.data : response;
    
  } catch (apiError) {
    console.error("Erreur API : Laravel est-il allumé ?", apiError);
    error.value = true;
  } finally {
    pending.value = false;
  }
});
</script>