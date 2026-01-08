
<script setup lang="ts">
import Navbar from "../../components/header.vue";
import Hero from "./sections/Hero.vue";
import About from "./sections/About.vue";
import PopularDishes from "./sections/PopularDishes.vue";
import Footer from "../../components/footer.vue"; 
</script>

<template>
  <Navbar />
  
  <main>
    <Hero />
    <PopularDishes />
    <About />
  </main>
  
  <Footer />
</template>