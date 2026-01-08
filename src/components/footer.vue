<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-brand">
        <div class="logo">
          <span class="logo-text">Bites</span>
        </div>
        <p class="brand-desc">Making healthy food accessible and delicious for everyone, everywhere.</p>
      </div>

      <div class="footer-links-group">
        <div class="link-column">
          <h4>Our Menus</h4>
          <a href="#">Berger</a>
          <a href="#">Pizza</a>
          <a href="#">Sea Foods</a>
          <a href="#">Desert</a>
        </div>
        <div class="link-column">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </div>
        <div class="link-column">
          <h4>Useful links</h4>
          <a href="#">Blog</a>
          <a href="#">Our Chefs</a>
          <a href="#">FAQs</a>
          <a href="#">Home Delivary</a>
        </div>
      </div>

      <div class="footer-social">
        <h4>Follow us on</h4>
        <div class="social-icons">
            <a href="#" class="social-link"><i class="fab fa-twitter"></i></a>
            <a href="#" class="social-link"><i class="fab fa-linkedin-in"></i></a>
            <a href="#" class="social-link"><i class="fab fa-facebook-f"></i></a>
          </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© Foodie 2026. All Rights Reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
.footer {
  background: #fffaf3;
  padding: 80px 8% 40px;
  border-top: 1px solid #f2e8da;
}

.footer-container {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  flex-wrap: wrap;
}

.footer-brand {
  flex: 1;
  min-width: 250px;
}

.logo-text {
  font-size: 24px;
  font-weight: 800;
  color: #ffb703;
}

.brand-desc {
  margin-top: 15px;
  color: #666;
  line-height: 1.6;
  max-width: 300px;
}

.footer-links-group {
  display: flex;
  gap: 60px;
  flex: 2;
  justify-content: space-around;
  min-width: 300px;
}

.link-column h4, .footer-social h4 {
  font-weight: 700;
  margin-bottom: 20px;
  color: #333;
}

.link-column a {
  display: block;
  color: #666;
  text-decoration: none;
  margin-bottom: 12px;
  transition: color 0.3s;
}

.link-column a:hover {
  color: #ffb703;
}
.social-icons {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.social-link {
  width: 40px;
  height: 40px;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #1a1a1a;
  text-decoration: none;
}

.footer-bottom {
  border-top: 1px solid #eee;
  padding-top: 30px;
  text-align: center;
  color: #677489;
  font-size: 0.9rem;
}

</style>