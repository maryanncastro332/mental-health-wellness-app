<template>
  <div class="app-container">
    <!-- Floating affirmation -->
    <div class="affirmation">🌞 “Breathe in calm. Breathe out stress.”</div>

    <!-- Navigation -->
    <header class="navbar" :class="{ scrolled: isScrolled }">
      <div class="nav-left">
        <span class="logo">🌿 MindfulSpace</span>
      </div>
      <nav class="nav-right">
        <router-link to="/" exact-active-class="active">Home</router-link>
        <router-link to="/breathing" exact-active-class="active">Breathing</router-link>
        <router-link to="/wellness" exact-active-class="active">Wellness</router-link>
        <router-link to="/ai-support" exact-active-class="active">AI Support</router-link>
      </nav>
    </header>

    <!-- Main content -->
    <main class="main-content">
      <section>
        <h2>🌿 Breathing Exercise</h2>
        <p>Follow guided breathing to relax your mind and body.</p>
      </section>
      <section>
        <h2>🧘 Wellness Tips</h2>
        <p>Daily practices to keep your spirit balanced and energized.</p>
      </section>
      <router-view />
    </main>

    <!-- Chatbot -->
    <div id="chatbot-container" class="chatbot-glow"></div>

    <!-- Footer -->
    <footer class="footer">
      ✨ “Peace begins with a single breath.” ✨
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const isScrolled = ref(false)

onMounted(() => {
  // Load chatbot widget safely
  const script = document.createElement('script')
  script.src = 'https://cdn.biel.ai/widget.js'
  script.async = true
  script.onload = () => {
    try {
      window.BielAIWidget?.init({
        selector: '#chatbot-container',
        projectId: 'your-project-id-here',
        theme: 'light',
      })
    } catch (e) {
      console.warn('Chatbot init failed:', e)
    }
  }
  document.body.appendChild(script)

  // Scroll listener
  const onScroll = () => { isScrolled.value = window.scrollY > 50 }
  window.addEventListener('scroll', onScroll)

  // Cleanup
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
  })
})
</script>

<style scoped>
/* Animated gradient background */
@keyframes gradientShift {
  0% { background: linear-gradient(to bottom, #fffde7, #e1f5fe); }
  50% { background: linear-gradient(to bottom, #ffe0b2, #c8e6c9); }
  100% { background: linear-gradient(to bottom, #fffde7, #e1f5fe); }
}

.app-container {
  font-family: 'Segoe UI', sans-serif;
  color: #222;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow-x: hidden;
  animation: gradientShift 20s ease infinite;
}

/* Decorative floating particles */
.app-container::before {
  content: '';
  position: absolute;
  width: 200%;
  height: 200%;
  background:
    radial-gradient(circle at 20% 30%, rgba(255,255,255,0.25), transparent 70%),
    radial-gradient(circle at 80% 70%, rgba(255,255,255,0.15), transparent 70%);
  animation: drift 60s linear infinite;
  z-index: 0;
}
@keyframes drift {
  from { transform: translateY(0); }
  to { transform: translateY(-60px); }
}

/* Affirmation bubble */
.affirmation {
  position: fixed;
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  background: #ffffffcc;
  backdrop-filter: blur(10px);
  padding: 0.6rem 1.2rem;
  border-radius: 20px;
  font-size: 0.95rem;
  color: #4e342e;
  z-index: 1001;
  animation: floatIn 1.2s ease-out, glowPulse 4s infinite, fadeCycle 12s infinite;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 12px rgba(255, 223, 186, 0.6); }
  50% { box-shadow: 0 0 20px rgba(255, 223, 186, 0.9); }
}
@keyframes fadeCycle {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
@keyframes floatIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Navbar with glassmorphism */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  padding: 1rem 2rem;
  margin-top: 3.5rem;
  border-radius: 0 0 16px 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 3.5rem;
  z-index: 1000;
  transition: all 0.3s ease;
}
.navbar.scrolled {
  background: rgba(255,255,255,0.85);
  box-shadow: 0 6px 16px rgba(0,0,0,0.1);
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo {
  font-size: 1.6rem; /* same size */
  font-weight: bold;
  color: #2e7d32;
  animation: pulse 2s infinite;
}
.logo:hover {
  transform: rotate(-3deg) scale(1.05);
  transition: transform 0.3s ease;
}

.nav-right {
  display: flex;
  gap: 1rem; /* same gap */
  align-items: center;
}
.nav-right a {
  color: #2e7d32;
  text-decoration: none;
  font-weight: 500;
  padding: 0.4rem 0.8rem; /* same padding */
  border-radius: 6px;
  transition: background 0.3s ease, color 0.3s ease;
  position: relative;
  font-size: 1rem; /* same size */
}
.nav-right a:hover {
  background-color: rgba(46, 125, 50, 0.1);
  color: #1b5e20;
}
.nav-right a::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0%;
  height: 2px;
  background: #2e7d32;
  transition: width 0.3s ease;
}
.nav-right a:hover::after {
  width: 100%;
}
.nav-right .active {
  background-color: rgba(46, 125, 50, 0.15);
}

/* Main content */
.main-content {
  padding: 2rem; /* same padding */
  flex: 1;
  position: relative;
  z-index: 1;
}
.main-content section {
  border: 2px solid transparent;
  background-clip: padding-box;
  border-radius: 16px;
  background: rgba(255,255,255,0.85);
  box-shadow: 0 6px 20px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, border 0.3s ease, box-shadow 0.3s ease;
  padding: 1.5rem; /* same padding */
  margin-bottom: 1.5rem;
}
.main-content section:hover {
  transform: translateY(-6px);
  border: 2px solid #81d4fa;
  box-shadow: 0 10px 24px rgba(0,0,0,0.12);
}

/* Chatbot with glow */
#chatbot-container {
  position: fixed;
  bottom: 20px; /* same position */
  right: 20px;
  z-index: 9999;
}
.chatbot-glow::before {
  content: '';
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 60px; /* same size */
  height: 60px;
  background: radial-gradient(circle, #81d4fa 0%, transparent 70%);
  border-radius: 50%;
  animation: pulseGlow 2s infinite, colorPulse 6s infinite;
  z-index: -1;
}
@keyframes colorPulse {
  0% { background: radial-gradient(circle, #81d4fa 0%, transparent 70%); }
  50% { background: radial-gradient(circle, #a5d6a7 0%, transparent 70%); }
  100% { background: radial-gradient(circle, #81d4fa 0%, transparent 70%); }
}
#chatbot-container:hover::before {
  transform: scale(1.3);
  opacity: 0.8;
}
@keyframes pulseGlow {
  0% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.2); opacity: 0.3; }
  100% { transform: scale(1); opacity: 0.6; }
}
@keyframes ripple {
  0% { transform: scale(0.8); opacity: 0.6; }
  100% { transform: scale(2.5); opacity: 0; }
}
#chatbot-container:active::before {
  animation: ripple 0.6s ease;
}

/* Footer */
.footer {
  text-align: center;
  padding: 1rem; /* same padding */
  font-size: 0.9rem; /* same size */
  color: #2e7d32;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(8px);
  border-radius: 12px 12px 0 0;
  box-shadow: 0 -4px 12px rgba(0,0,0,0.05);
  animation: fadeInUp 1s ease-out;
}

/* Shared animations */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
