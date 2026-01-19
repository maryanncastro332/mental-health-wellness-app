<template>
  <section class="breathing-page">
    <div class="breathing-container">
      <h1>🧘‍♀️ Breathing Exercises</h1>
      <p>Follow the rhythm below to relax and refocus.</p>

      <div class="breathing-circle" :class="{ animate: isAnimating }">
        <span class="breath-text">{{ breathPhase }}</span>
      </div>

      <button class="start-btn" @click="startBreathing" :disabled="isAnimating">
        {{ isAnimating ? 'Relaxing...' : 'Start Exercise' }}
      </button>
    </div>
    <!-- Decorative background waves -->
    <div class="background-waves"></div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const isAnimating = ref(false)
const breathPhase = ref('Ready?')

function startBreathing() {
  isAnimating.value = true
  let cycle = 0
  const phases = [
    { text: 'Inhale', duration: 4000 },
    { text: 'Hold', duration: 7000 },
    { text: 'Exhale', duration: 8000 },
  ]

  function runCycle() {
    if (!isAnimating.value) return
    const phase = phases[cycle % phases.length]
    breathPhase.value = phase.text
    setTimeout(() => {
      cycle++
      runCycle()
    }, phase.duration)
  }

  runCycle()

  // Stop after 4 full cycles
  setTimeout(() => {
    isAnimating.value = false
    breathPhase.value = 'Done!'
  }, 4 * 19000)
}
</script>

<style scoped>
/* Page background */
.breathing-page {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
  background: linear-gradient(135deg, #e3f2fd, #e8f5e9);
  min-height: 100vh;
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

/* Container card */
.breathing-container {
  max-width: 500px;
  text-align: center;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  padding: 2.5rem;
  border-radius: 20px;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
  animation: fadeInUp 1s ease-out;
  position: relative;
  z-index: 1;
}

h1 {
  font-size: 2.2rem;
  margin-bottom: 0.5rem;
  color: #00796b;
  animation: pulseTitle 3s infinite;
}

p {
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 2rem;
}

/* Breathing circle */
.breathing-circle {
  width: 220px;
  height: 220px;
  margin: 0 auto 1.5rem;
  border-radius: 50%;
  background: radial-gradient(circle, #b2dfdb, #80cbc4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  font-weight: bold;
  color: #004d40;
  box-shadow: 0 0 25px rgba(0, 121, 107, 0.4);
  transition: transform 4s ease-in-out;
}

.breathing-circle.animate {
  animation: breathe 19s ease-in-out infinite;
}

@keyframes breathe {
  0% { transform: scale(1); }
  21% { transform: scale(1.3); } /* Inhale */
  58% { transform: scale(1.3); } /* Hold */
  100% { transform: scale(1); } /* Exhale */
}

/* Button styling */
.start-btn {
  background: linear-gradient(90deg, #00796b, #004d40);
  color: white;
  border: none;
  padding: 0.8rem 1.6rem;
  border-radius: 10px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: transform 0.2s, background 0.3s;
}

.start-btn:hover {
  transform: scale(1.05);
  background: linear-gradient(90deg, #004d40, #00251a);
}

.start-btn:disabled {
  background: #a7a7a7;
  cursor: not-allowed;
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
