import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { getAiMessage } from './services/aiService'

// Example: Calling the AI service on app initialization
getAiMessage("I feel tired and stressed")
  .then((response) => {
    console.log("AI Wellness Tip:", response)
  })
  .catch((error) => {
    console.error("AI Service Error:", error)
  })

const app = createApp(App)

app.use(router)

app.mount('#app')