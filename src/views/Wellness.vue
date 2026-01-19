<template>
  <section class="wellness-page">
    <div class="wellness-container">
      <h1>🌿 Wellness Tips</h1>
      <p>Explore simple ways to improve your mental and physical well-being.</p>

      <div class="tips-grid">
        <div class="tip-card" v-for="(tip, index) in tips" :key="index">
          <span class="icon">{{ tip.icon }}</span>
          <h3>{{ tip.title }}</h3>
          <p>{{ tip.description }}</p>
        </div>
      </div>
    </div>
    <!-- Decorative background waves -->
    <div class="background-waves"></div>
  </section>
</template>

<script setup>
const tips = [
  {
    icon: '💧',
    title: 'Stay Hydrated',
    description: 'Drink at least 8 glasses of water a day to support brain and body function.',
  },
  {
    icon: '😴',
    title: 'Get Enough Sleep',
    description: 'Aim for 7–9 hours of quality sleep to recharge your mind and body.',
  },
  {
    icon: '🚶‍♀️',
    title: 'Move Regularly',
    description: 'Take short walks, stretch, or exercise to boost mood and circulation.',
  },
  {
    icon: '🧘',
    title: 'Practice Mindfulness',
    description: 'Spend a few minutes each day in meditation or deep breathing to reduce stress.',
  },
  {
    icon: '🥗',
    title: 'Eat Balanced Meals',
    description: 'Include fruits, vegetables, and whole grains to nourish your body and mind.',
  },
  {
    icon: '📵',
    title: 'Take Digital Breaks',
    description: 'Unplug from screens regularly to rest your eyes and reset your focus.',
  },
]
</script>

<style scoped>
/* Page background */
.wellness-page {
  position: relative;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #f1f8e9, #e3f2fd);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

/* Decorative animated waves */
.background-waves {
  position: absolute;
  top: 0; left: 0;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3), transparent 70%),
              radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2), transparent 70%);
  animation: drift 60s linear infinite;
  z-index: 0;
}
@keyframes drift {
  from { transform: translateY(0); }
  to { transform: translateY(-80px); }
}

.wellness-container {
  max-width: 1100px;
  text-align: center;
  position: relative;
  z-index: 1;
  animation: fadeInUp 1s ease-out;
}

h1 {
  font-size: 2.4rem;
  color: #2e7d32;
  margin-bottom: 0.5rem;
  animation: pulseTitle 3s infinite;
}

p {
  font-size: 1.2rem;
  color: #555;
  margin-bottom: 2.5rem;
}

/* Grid layout */
.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 2rem;
}

/* Card design */
.tip-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: transform 0.4s ease, box-shadow 0.4s ease;
  position: relative;
  overflow: hidden;
}
.tip-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
}

/* Decorative hover glow */
.tip-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(46,125,50,0.15), transparent 70%);
  transform: scale(0);
  transition: transform 0.5s ease;
  border-radius: 50%;
  z-index: 0;
}
.tip-card:hover::before {
  transform: scale(1);
}

.icon {
  font-size: 2.4rem;
  display: block;
  margin-bottom: 0.8rem;
  z-index: 1;
  position: relative;
}

h3 {
  margin-bottom: 0.6rem;
  color: #388e3c;
  font-size: 1.3rem;
  z-index: 1;
  position: relative;
}

.tip-card p {
  font-size: 1rem;
  color: #444;
  z-index: 1;
  position: relative;
}

/* Animations */
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulseTitle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
</style>
