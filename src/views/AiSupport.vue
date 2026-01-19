<template>
  <section class="ai-support">
    <div class="chat-container">
      <h1>🤖 AI Support</h1>
      <p>Chat with our AI for support and guidance. It's available 24/7 to help you feel better.</p>

      <div class="chat-box">
        <!-- History of messages -->
        <div class="messages">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="['message', msg.sender]"
          >
            <span>{{ msg.text }}</span>
          </div>
        </div>

        <!-- Input area -->
        <form class="input-area" @submit.prevent="sendMessage">
          <input
            v-model="userInput"
            type="text"
            placeholder="Type your message..."
            required
          />
          <button type="submit">Send</button>
        </form>
      </div>

      <!-- History list -->
      <div class="mt-6 p-4 bg-green-50 rounded shadow">
        <h2 class="font-bold mb-2">Conversation History</h2>
        <ul class="text-left text-sm text-gray-700 space-y-2">
          <li v-for="(msg, index) in messages" :key="'history-' + index">
            <strong>{{ msg.sender === 'user' ? 'You' : 'AI' }}:</strong> {{ msg.text }}
          </li>
        </ul>
      </div>

      <p class="text-xs text-gray-500 mt-4">
        ⚠️ This is not medical advice. For serious concerns, please consult a professional.
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { getAiMessage } from '../services/aiService'

const userInput = ref('')
const messages = ref([
  { sender: 'bot', text: 'Hi there! How can I support you today?' },
])
const loading = ref(false)

async function sendMessage() {
  const text = userInput.value.trim()
  if (!text) return

  // Push user message
  messages.value.push({ sender: 'user', text })
  userInput.value = ''

  // Show loading message
  loading.value = true
  messages.value.push({ sender: 'bot', text: 'AI is thinking...' })

  // Call AI service
  const aiResponse = await getAiMessage(
    "Give a supportive message for someone who feels: " + text
  )

  // Replace loading message with AI response
  messages.value.pop()
  messages.value.push({ sender: 'bot', text: aiResponse })
  loading.value = false
}
</script>
