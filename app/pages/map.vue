<template>
  <div class="p-4 h-screen flex flex-col">
    <h1 class="text-2xl font-bold mb-4">Carte Interactive 🗺️</h1>
    
    <div v-if="loading" class="text-gray-600 mb-2">Chargement de la carte...</div>
    
    <capacitor-google-map ref="mapRef" id="map" class="flex-grow rounded-lg shadow-md border"></capacitor-google-map>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { GoogleMap } from '@capacitor/google-maps';
import { Geolocation } from '@capacitor/geolocation';

const mapRef = ref(null);
const loading = ref(true);
let myMap = null;
let mainDiv = null; 
let currentPolylineId = null; 

onMounted(async () => {
  document.documentElement.style.background = 'transparent';
  document.body.style.background = 'transparent';
  
  mainDiv = document.querySelector('#__nuxt > div');
  if (mainDiv) {
    mainDiv.style.setProperty('background-color', 'transparent', 'important');
  }

  await nextTick(); 
  await new Promise(r => setTimeout(r, 500));

  // 📍 On force Biot pour éviter que l'émulateur te téléporte aux États-Unis
  let myLat = 43.627;
  let myLng = 7.098;

  try {
    if (!mapRef.value) return;
    
    myMap = await GoogleMap.create({
      id: 'my-map',
      element: mapRef.value,
      apiKey: 'AIzaSyDUNPmmoihsHO_HSLQdlmWRDtFRNSP8oeM', 
      config: {
        center: { lat: myLat, lng: myLng },
        zoom: 10, 
      },
    });

    await myMap.addMarker({
      coordinate: { lat: myLat, lng: myLng },
      title: 'Ma position'
    });

    // 🚨 DÉTECTION DU PROBLÈME DE CHARGEMENT DES ANNONCES
    try {
      const response = await $fetch(`http://10.0.2.2:8000/api/ads?lat=${myLat}&lng=${myLng}`);
      const adsList = response.data ? response.data : response;

      if (!adsList || adsList.length === 0) {
        alert("❌ Laravel a répondu, mais la liste des annonces est VIDE !");
      } else {
        alert(`✅ Succès : ${adsList.length} annonces trouvées !`);
      }

      for (const ad of adsList) {
        if (ad.lat && ad.lng) {
          await myMap.addMarker({
            coordinate: { 
              lat: Number(ad.lat), 
              lng: Number(ad.lng)  
            },
            title: ad.title,
            snippet: `À ${Math.round(ad.distance || 0)} km`
          });
        }
      }
    } catch (apiError) {
      alert("🚨 ERREUR FATALE : Impossible de contacter Laravel ! Ton serveur (php artisan serve) est-il bien allumé ?");
      console.error("Détails :", apiError);
    }

    // 🛣️ GESTION DU CLIC ET DE L'ITINÉRAIRE (AVEC PROXY)
    await myMap.setOnMarkerClickListener(async (marker) => {
      if (marker.title === 'Ma position') return;

      alert(`Calcul du trajet vers "${marker.title}" en cours... ⏳`);

      const destLat = marker.coordinate ? marker.coordinate.lat : marker.latitude;
      const destLng = marker.coordinate ? marker.coordinate.lng : marker.longitude;

      const origin = `${myLat},${myLng}`;
      const dest = `${destLat},${destLng}`;
      const apiKey = 'AIzaSyDUNPmmoihsHO_HSLQdlmWRDtFRNSP8oeM';

      try {
        const googleUrl = `https://maps.googleapis.com/maps/api/directions/json?origin=${origin}&destination=${dest}&key=${apiKey}`;
        const routeData = await $fetch(`https://corsproxy.io/?${encodeURIComponent(googleUrl)}`);
        
        if (routeData.routes && routeData.routes.length > 0) {
          const trajet = routeData.routes[0].legs[0];
          const distanceText = trajet.distance.text;
          const durationText = trajet.duration.text;
          
          if (currentPolylineId) {
            await myMap.removePolylines([currentPolylineId]);
          }
          
          const polylines = await myMap.addPolylines([{
            path: [
              { lat: myLat, lng: myLng },
              { lat: destLat, lng: destLng }
            ],
            strokeColor: '#0055ff', 
            strokeWeight: 5
          }]);
          currentPolylineId = polylines[0]; 
          
          alert(`✅ TRAJET TROUVÉ !\n📏 Distance : ${distanceText}\n⏱️ Trajet routier : ${durationText}`);
        } else {
          alert(`❌ Impossible de trouver un trajet routier vers l'annonce : ${marker.title}`);
        }
      } catch (err) {
        alert("🚨 ERREUR API ! Le proxy a échoué.");
        console.error("Erreur API Directions :", err);
      }
    });

    loading.value = false;
  } catch (error) {
    console.error("Erreur de la carte :", error);
  }
});

onUnmounted(() => {
  document.documentElement.style.background = '';
  document.body.style.background = '';
  if (mainDiv) {
    mainDiv.style.removeProperty('background-color');
  }

  if (myMap) myMap.destroy();
});
</script>

<style scoped>
capacitor-google-map {
  display: block;
  width: 100%;
  height: 65vh; 
  background-color: transparent;
}
</style>