// comment this lines

<script setup lang="ts">
import { ref } from "vue";
import { dishes } from '../../dishes'

const scrollContainer = ref<HTMLElement | null>(null);

const scroll = (direction: "left" | "right") => {
  if (scrollContainer.value) {
    const scrollAmount = direction === "left" ? -350 : 350;
    scrollContainer.value.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  }
};
</script>

<template>
  <section class="dishes">
    <div class="dishes-header">
      <h2>Popular Dishes</h2>
      <div class="arrows">
        <button @click="scroll('left')"><i class="fas fa-arrow-left"></i></button>
        <button @click="scroll('right')"><i class="fas fa-arrow-right"></i></button>
      </div>
    </div>

    <div class="scroll-wrapper" ref="scrollContainer">
      <div v-for="(dish, index) in dishes" :key="index" class="card">
        <div class="img-box">
          <img :src="`/src/assets/images/${dish.image}`" :alt="dish.name" />
        </div>

        <h3>{{ dish.name }}</h3>

        <p class="desc">{{ dish.description }}</p>

        <div class="card-bottom">
          <span class="price">{{ dish.price }}</span>
          <button class="add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dishes {
  padding: 60px 80px;
  background: #fffaf3;
  overflow: hidden;
}
.dishes-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 32px;
}
.arrows button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #ffb703;
  cursor: pointer;
  margin-left: 10px;
}

.scroll-wrapper {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: none;
  padding-bottom: 20px;
}
.scroll-wrapper::-webkit-scrollbar {
  display: none;
}

.card {
  min-width: 280px;
  background: #fff;
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
}
.img-box {
  height: 130px;
  display: flex;
  justify-content: center;
  margin-bottom: 15px;
}
.img-box img {
  max-height: 100%;
  object-fit: contain;
}
.desc {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
  flex-grow: 1;
}
.card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.price {
  font-weight: 700;
}
.add-to-cart {
  border: 1px solid #ffb703;
  background: transparent;
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
}
</style>
