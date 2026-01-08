<script setup lang="ts">
import Navbar from "../../components/header.vue";
import PopularDishesPage from "./sections/PopularDishesPage.vue";
import Footer from "../../components/footer.vue"; 
</script>

<template>
  <Navbar />
  
  <main>
    <PopularDishesPage />
  </main>
  
  <Footer />
</template>