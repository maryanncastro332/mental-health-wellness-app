<template>
  <section class="ai-support">
    <div class="chat-container">
      <h1>🤖 AI Support</h1>
      <p>Chat with our AI for support and guidance. It's available 24/7 to help you feel better.</p>

      <div class="chat-box">
        <div class="messages">
          <div
            v-for="(msg, index) in messages"
            :key="index"
            :class="['message', msg.sender]"
          >
            <span>{{ msg.text }}</span>
          </div>
        </div>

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
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const userInput = ref('')
const messages = ref([
  { sender: 'bot', text: 'Hi there! How can I support you today?' },
])

function sendMessage() {
  const text = userInput.value.trim()
  if (!text) return

  messages.value.push({ sender: 'user', text })
  userInput.value = ''

  // Simulated AI response (replace with real API call)
  setTimeout(() => {
    messages.value.push({
      sender: 'bot',
      text: 'Thanks for sharing. I’m here to help. Can you tell me more?',
    })
  }, 1000)
}
</script>

<style scoped>
.ai-support {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem 1rem;
  min-height: 100vh;
  background: linear-gradient(to bottom right, #f5faff, #e8f5e9);
}

.chat-container {
  max-width: 600px;
  width: 100%;
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
}

h1 {
  font-size: 2rem;
  color: #2e7d32;
  margin-bottom: 0.5rem;
}

p {
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 1.5rem;
}

.chat-box {
  display: flex;
  flex-direction: column;
  height: 400px;
  border: 1px solid #ccc;
  border-radius: 12px;
  overflow: hidden;
}

.messages {
  flex: 1;
  padding: 1rem;
  overflow-y: auto;
  background: #f9f9f9;
}

.message {
  margin-bottom: 1rem;
  max-width: 80%;
  padding: 0.6rem 1rem;
  border-radius: 12px;
  word-wrap: break-word;
}

.message.user {
  background: #dcedc8;
  align-self: flex-end;
  text-align: right;
}

.message.bot {
  background: #e3f2fd;
  align-self: flex-start;
  text-align: left;
}

.input-area {
  display: flex;
  border-top: 1px solid #ccc;
}

.input-area input {
  flex: 1;
  padding: 0.75rem;
  border: none;
  outline: none;
  font-size: 1rem;
}

.input-area button {
  background: #2e7d32;
  color: white;
  border: none;
  padding: 0 1.2rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.input-area button:hover {
  background: #1b5e20;
}
</style>