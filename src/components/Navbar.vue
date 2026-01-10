<template>
  <nav class="main-nav">
    <router-link to="/">Home</router-link>
    <router-link to="/breathing">Breathing</router-link>
    <router-link to="/wellness">Wellness</router-link>
    <router-link to="/ai-support">AI Support</router-link>
  </nav>
</template>

<style scoped>
.main-nav {
  width: 100%;                 /* full width across screen */
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;     /* center links horizontally */
  gap: 3rem;                   /* spacing between links */
  padding: 1.5rem 0;           /* taller bar */
  font-size: 1.5rem;           /* bigger text for desktop */
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  position: sticky;            /* stays at top when scrolling */
  top: 0;
  z-index: 1000;
}

.main-nav a {
  color: #2e7d32;
  text-decoration: none;
  position: relative;
  transition: color 0.3s ease;
}

.main-nav a:hover {
  color: #1b5e20;
}

.main-nav a::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 0%;
  height: 3px;
  background: #2e7d32;
  transition: width 0.3s ease;
}

.main-nav a:hover::after {
  width: 100%;
}
</style>
