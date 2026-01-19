<template>
  <section class="home-page">
    <div class="home-container">
      <h1>🌼 Welcome to Your Wellness Companion</h1>
      <p>
        Discover tools and tips to support your mental health, reduce stress, and improve your well-being.
      </p>
      <router-link to="/wellness" class="start-btn">Get Started</router-link>
    </div>
  </section>
</template>

<script setup>
// No script needed yet — interactivity handled by router-link
</script>

<style scoped>
.home-page {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
  background: linear-gradient(to bottom right, #e3f2fd, #f1f8e9);
  min-height: 80vh;
}

.home-container {
  max-width: 700px;
  text-align: center;
  background-color: white;
  padding: 2.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

h1 {
  font-size: 2.2rem;
  color: #2e7d32;
  margin-bottom: 1rem;
}

p {
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 2rem;
}

.start-btn {
  display: inline-block;
  background-color: #2e7d32;
  color: white;
  padding: 0.6rem 1.2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: background 0.3s ease;
}

.start-btn:hover {
  background-color: #1b5e20;
}
</style>