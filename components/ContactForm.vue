<template>
  <form id="contact-form" class="text-sm" @submit.prevent="handleSubmit">
    <div class="flex flex-col">
      <label for="name-input" class="mb-2">_{{ text.form.name }}:</label>
      <input
        id="name-input"
        type="text"
        name="name"
        :value="name"
        :placeholder="text.form.name"
        class="p-2 mb-5 placeholder-slate-600"
        required
        @input="$emit('update:name', $event.target.value)"
      />
    </div>
    <div class="flex flex-col">
      <label for="email-input" class="mb-2">_{{ text.form.email }}:</label>
      <input
        id="email-input"
        type="email"
        name="email"
        :value="email"
        :placeholder="text.form.email"
        class="p-2 mb-5 placeholder-slate-600"
        required
        @input="$emit('update:email', $event.target.value)"
      />
    </div>
    <div class="flex flex-col">
      <label for="message-input" class="mb-2">_{{ text.form.message }}:</label>
      <textarea
        id="message-input"
        name="message"
        :value="message"
        :placeholder="text.form.message"
        class="placeholder-slate-600"
        required
        @input="$emit('update:message', $event.target.value)"
      ></textarea>
    </div>
    <button id="submit-button" type="submit" class="py-2 px-4">{{ text.form.submit }}</button>
    <p v-if="submitted" class="form-status">{{ text.form.sent }}</p>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
})

defineEmits(['update:name', 'update:email', 'update:message'])

const { text } = usePortfolio()
const submitted = ref(false)

function handleSubmit() {
  const subject = encodeURIComponent(`Portfolio contact from ${props.name}`)
  const body = encodeURIComponent(`${props.message}\n\nReply to: ${props.email}`)
  window.location.href = `mailto:halilkolakann@gmail.com?subject=${subject}&body=${body}`
  submitted.value = true
}
</script>

<style scoped>
form {
  @apply font-fira_retina text-menu-text;
}

input {
  background-color: #011221;
  border: 2px solid #1E2D3D;
  border-radius: 7px;
  color: #E5E9F0;
  font-size: 13px;
}

#message-input {
  background-color: #011221;
  border: 2px solid #1E2D3D;
  border-radius: 7px;
  resize: none;
  height: 140px;
  padding: 10px;
  color: #E5E9F0;
  font-size: 13px;
}

#submit-button {
  @apply font-fira_retina text-white text-sm;
  background-color: #1E2D3D;
  border-radius: 7px;
  margin-top: 20px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

#submit-button:hover {
  background-color: #263B50;
}

input:focus,
#message-input:focus {
  outline: none;
  border: 2px solid #607b96;
  box-shadow: #607b9669 0px 0px 0px 2px;
}

#contact-form {
  max-width: 370px;
  width: 100%;
}

.form-status {
  margin-top: 12px;
  color: #43D9AD;
  font-size: 12px;
}
</style>
