<template>
  <footer class="flex md:justify-between border-top text-menu-text font-fira_retina">

    <!-- social icons -->
    <div class="w-full flex justify-between md:justify-start">
      <span id="social-title" class="h-full flex shrink-0 justify-center items-center border-right px-5">
        {{ text.findMe }}
      </span>
      <div id="social-icons" class="flex">
        <a
          v-if="social.linkedin.url"
          :href="social.linkedin.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex justify-center items-center"
          :aria-label="social.linkedin.title"
          title="LinkedIn"
        >
          <img src="/icons/social/linkedin.svg" :alt="social.linkedin.title" />
        </a>
        <a
          v-if="social.github.url"
          :href="social.github.url"
          target="_blank"
          rel="noopener noreferrer"
          class="flex justify-center items-center"
          :aria-label="social.github.title"
          title="GitHub"
        >
          <img src="/icons/social/github.svg" :alt="social.github.title" />
        </a>
      </div>
    </div>

    <!-- github user -->
    <a
      v-if="social.github.url"
      :href="social.github.url"
      target="_blank"
      rel="noopener noreferrer"
      class="hidden md:flex items-center px-5 border-left shrink-0"
    >
      @{{ social.github.user }}
      <img src="/icons/social/github.svg" alt="github" />
    </a>

  </footer>
</template>

<script setup>
import { computed } from 'vue'

const { content, text } = usePortfolio()
const social = computed(() => content.value.contacts.social)
</script>

<style>
footer {
  height: 40px;
  min-height: 40px;
  font-size: 13px;
}

footer a:hover {
  background-color: #1e2d3d74;
}

#social-icons > a {
  border-right: 1px solid #1E2D3D;
  height: 100%;
  width: 50px;
}

#social-icons > a > img {
  width: 1.25rem;
  height: 1.25rem;
  margin: auto;
  opacity: 0.55;
  transition: opacity 0.2s ease;
}

footer > a > img {
  width: 1.25rem;
  height: 1.25rem;
  margin-left: 0.5rem;
}

#social-icons > a:hover img {
  opacity: 1;
}

@media (max-width: 768px) {
  #social-title {
    border-right: none;
    padding-left: 0.75rem;
    padding-right: 0.75rem;
  }

  #social-icons > a {
    border-right: none;
    border-left: 1px solid #1E2D3D;
  }

  #social-icons > a > img {
    width: 1.35rem;
    height: 1.35rem;
  }
}
</style>
