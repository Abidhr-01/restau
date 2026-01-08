<script setup lang="ts">
import { ref, computed } from 'vue'
import { dishes } from '../../dishes' 

const categories = ['Special Foods', 'Mexican', 'Italian', 'Japanese', 'Drinks', 'Lunch']
const activeCategory = ref('Italian')

const filteredDishes = computed(() => {
  return dishes.filter(dish => dish.category === activeCategory.value)
})
</script>

<template>
  <section class="menu-section">
    <h1>Our Regular Menu Pack</h1>

    <div class="category-tabs">
      <button 
        v-for="cat in categories" 
        :key="cat"
        :class="{ active: activeCategory === cat }"
        @click="activeCategory = cat"
      >
        {{ cat }}
      </button>
      <button class="more-btn">More Item +</button>
    </div>

    <div class="menu-grid">
      <div v-for="(dish, index) in filteredDishes" :key="index" class="menu-card">
        <div class="img-container">
          <img :src="`/src/assets/images/${dish.image}`" :alt="dish.name" />
        </div>

        <h3>{{ dish.name }}</h3>

        <p class="desc">{{ dish.description }}</p>

        <div class="card-footer">
          <span class="price">{{ dish.price }}</span>
          <button class="add-to-cart">Add To Cart</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

.menu-section {
  padding: 60px 5%;
  text-align: center;
  background: #fffaf3;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 40px;
}

.category-tabs {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 50px;
}

.category-tabs button {
  padding: 10px 25px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 30px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.category-tabs button:hover, 
.category-tabs button.active {
  background: #ffb703;
  border-color: #ffb703;
  color: white;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
}

.menu-card {
  background: white;
  padding: 30px;
  border-radius: 25px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  transition: transform 0.3s ease;
  display: flex;
  flex-direction: column;
}

.menu-card:hover {
  transform: translateY(-10px);
}

.img-container img {
  width: 100%;
  height: 180px;
  object-fit: contain;
  margin-bottom: 20px;
}

.desc {
  font-size: 0.9rem;
  color: #777;
  line-height: 1.5;
  margin-bottom: 20px;
  flex-grow: 1;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-weight: 700;
  font-size: 1.2rem;
}

.add-to-cart {
  background: none;
  border: 1px solid #ffb703;
  color: #333;
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.2s ease;
}

.add-to-cart:hover {
  background: #ffb703;
  color: white;
}
</style>