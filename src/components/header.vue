<template>
  <header class="header">
    <div class="logo">Bites</div>

    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/popular-dishes">Menu</RouterLink>
      <RouterLink to="/about">About us</RouterLink>
      <RouterLink to="/blog">Blog</RouterLink>
      <RouterLink to="/contact">Contact</RouterLink>
    </nav>

    <div class="foot-actions">
      <button class="btn-secondary">Order Now</button>
      <button class="btn-primary">Reserve Table</button>
    </div>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  padding: 20px 80px;
}
nav a {
  margin: 0 15px;
  text-decoration: none;
  color: #333;
  align-items: right;
}

.nav-actions {
  display: flex;
  gap: 12px;
}

.btn-primary {
  background: #ffb703;
  border: none;
  padding: 10px 18px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 600;
}

.btn-secondary {
  background: transparent;
  border: 1px solid #ffb703;
  color: #333;
  padding: 10px 18px;
  border-radius: 20px;
  cursor: pointer;
}
</style>
