<template>
  <div class="code-container flex font-fira_retina text-menu-text">
    <div class="line-numbers lg:flex flex-col w-10 hidden shrink-0 select-none">
      <span v-for="n in 12" :key="n" class="line-num">{{ n }}</span>
    </div>
    <pre class="text-container"><code><span class="tag">const</span> <span class="tag-name">button</span> = <span class="tag-name">document.querySelector</span>(<span class="text-codeline-link">'#sendBtn'</span>);

<span class="tag">const</span> <span class="tag-name">message</span> = {
  <span class="tag-name">name</span>: <span class="text-codeline-link">"{{ name }}"</span>,
  <span class="tag-name">email</span>: <span class="text-codeline-link">"{{ email }}"</span>,
  <span class="tag-name">message</span>: <span class="text-codeline-link">"{{ message }}"</span>,
  <span class="tag-name">date</span>: <span class="text-codeline-link">"{{ date }}"</span>
};

<span class="tag-name">button.addEventListener</span>(<span class="text-codeline-link">'click'</span>, () <span class="tag">=&gt;</span> {
  <span class="tag-name">form.send</span>(<span class="tag-name">message</span>);
});</code></pre>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

defineProps({
  name: { type: String, default: '' },
  email: { type: String, default: '' },
  message: { type: String, default: '' },
})

const date = ref('')

onMounted(() => {
  date.value = new Date().toDateString()
})
</script>

<style scoped>
.tag {
  color: #C98BDF;
}

.tag-name {
  color: #819bff;
}

.code-container {
  display: flex;
  align-items: flex-start;
  line-height: 1.75;
}

.line-numbers {
  text-align: right;
  padding-right: 16px;
  color: #607B96;
}

.line-num {
  display: block;
}

.text-container {
  margin: 0;
  width: 100%;
  overflow-x: auto;
  white-space: pre;
  font-size: 13px;
  font-family: 'Fira Code Retina', monospace;
  color: #607B96;
}
</style>
