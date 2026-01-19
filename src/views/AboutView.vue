<template>
  <div class="about">
    <div class="about-card">
      <h1>🌿 About MindfulSpace</h1>
      <p>
        Welcome to MindfulSpace — a place where calm meets clarity.  
        Our mission is to help you breathe, relax, and reconnect with yourself.
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Base styling */
.about {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to right, #fffde7, #e1f5fe);
  font-family: 'Segoe UI', sans-serif;
  padding: 2rem;
}

/* Card design */
.about-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  padding: 3rem;
  max-width: 700px;
  text-align: center;
  box-shadow: 0 8px 24px rgba(0,0,0,0.1);
  animation: fadeInUp 1s ease-out;
}

/* Typography */
.about-card h1 {
  font-size: 2.2rem;
  color: #2e7d32;
  margin-bottom: 1rem;
  animation: pulse 3s infinite;
}

.about-card p {
  font-size: 1.2rem;
  color: #444;
  line-height: 1.6;
}

/* Animations */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

/* Desktop-specific tweaks */
@media (min-width: 1024px) {
  .about-card {
    padding: 4rem;
    font-size: 1.3rem;
  }
}
</style>
