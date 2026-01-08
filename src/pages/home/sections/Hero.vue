<template>
  <section class="hero">
    <!-- LEFT CONTENT -->
    <div class="left">
      <h1>
        We Serve The Test <br />
        You Love 😍
      </h1>

      <p>
        This is a type of restaurant which typically serves food and drinks,
        in addition to light refreshments such as baked goods or snacks.
        The term comes from the French word meaning food.
      </p>

      <div class="actions">
        <button class="btn-primary">Explore Food</button>
        <button class="btn-secondary">Search</button>
      </div>
    </div>

    <!-- RIGHT CONTENT -->
    <div class="right">
      <img class="main-image" :src="activeImage" alt="Food" />

      <ul class="categories">
        <li
          v-for="(item, index) in categories"
          :key="index"
          :class="{ active: index === activeIndex }"
          @click="activeIndex = index"
        >
          <span>{{ item.name }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: "Hero",
  data() {
    return {
      activeIndex: 0,
      categories: [
        {
          name: "Dishes",
          image: new URL("../../../assets/images/hero-dish.png", import.meta.url).href
        },
        {
          name: "Dessert",
          image: new URL("../../../assets/images/desert.png", import.meta.url).href
        },
        {
          name: "Drinks",
          image: new URL("../../../assets/images/drinks.png", import.meta.url).href
        }
      ]
    };
  },
  computed: {
    activeImage() {
      return this.categories[this.activeIndex].image;
    }
  }
};
</script>

<style scoped>
.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 80px;
  background: #fffaf3;
}

/* LEFT */
.left {
  max-width: 480px;
}

.left h1 {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
}

.left p {
  color: #666;
  margin-bottom: 30px;
}

.actions {
  display: flex;
  gap: 12px;
}

.btn-primary {
  background: #ffb703;
  color: #000;
  border: none;
  padding: 12px 22px;
  border-radius: 30px;
  font-weight: 600;
}

.btn-secondary {
  background: white;
  border: 1px solid #ccc;
  padding: 12px 22px;
  border-radius: 30px;
}

/* RIGHT */
.right {
  position: relative;
  display: flex;
  align-items: center;
}

.main-image {
  width: 420px;
  height: 420px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}


/* CATEGORY LIST */
.categories {
  list-style: none;
  margin-left: 30px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.categories li {
  display: flex;
  align-items: center;
  gap: 10px;
  background: white;
  padding: 10px 16px;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  opacity: 0.6;
}

.categories li.active {
  opacity: 1;
  border: 1px solid #ffb703;
}

.categories img {
  width: 22px;
  height: 22px;
}
</style>
