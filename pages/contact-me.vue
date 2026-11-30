<template>
  <main id="contact-me" class="page">

    <div id="mobile-page-title">
      <h2>_{{ text.navigation.contact }}</h2>
    </div>

    <div id="page-menu" class="w-full h-full flex flex-col border-right">

      <!-- contacts -->
      <div id="contacts" class="submenu">
        <div class="title" @click="contactsOpen = !contactsOpen">
          <img class="arrow" :class="{ open: contactsOpen }" src="/icons/arrow.svg" alt="" />
          <h3>{{ contact.direct.title }}</h3>
        </div>
        <div v-show="contactsOpen" id="links">
          <div v-for="(source, key) in contact.direct.sources" :key="key" class="link">
            <img :src="'/icons/' + key + '.svg'" alt="" />
            <a
              v-if="key === 'email'"
              :href="`mailto:${source}`"
              class="font-fira_retina text-menu-text hover:text-white text-xs truncate"
            >
              {{ source }}
            </a>
            <a
              v-else-if="key === 'phone'"
              :href="`tel:${source.replaceAll(' ', '')}`"
              class="font-fira_retina text-menu-text hover:text-white text-xs"
            >
              {{ source }}
            </a>
            <a
              v-else-if="key === 'website'"
              :href="`https://${source}`"
              target="_blank"
              rel="noopener noreferrer"
              class="font-fira_retina text-menu-text hover:text-white text-xs"
            >
              {{ source }}
            </a>
            <span v-else class="font-fira_retina text-menu-text text-xs">{{ source }}</span>
          </div>
        </div>
      </div>

      <!-- find me also in -->
      <div v-if="contact.find_me_also_in" id="find-me-in" class="submenu border-top">
        <div class="title" @click="findMeOpen = !findMeOpen">
          <img class="arrow" :class="{ open: findMeOpen }" src="/icons/arrow.svg" alt="" />
          <h3>{{ contact.find_me_also_in.title }}</h3>
        </div>
        <div v-show="findMeOpen" id="links">
          <div v-for="(source, key) in contact.find_me_also_in.sources" :key="key" class="link">
            <img src="/icons/link.svg" alt="" />
            <a
              :href="source.url + (source.user || '')"
              class="font-fira_retina text-menu-text hover:text-white text-xs"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ source.title }}
            </a>
          </div>
        </div>
      </div>

    </div>

    <div class="flex flex-col w-full overflow-hidden">

      <!-- windows tab -->
      <div class="tab-height w-full hidden lg:flex border-bot items-center">
        <div class="flex items-center border-right h-full">
          <p class="font-fira_regular text-menu-text text-sm px-3">{{ contact.direct.title }}</p>
          <img src="/icons/close.svg" alt="" class="m-3 opacity-60" />
        </div>
      </div>

      <!-- main -->
      <div class="flex lg:grid lg:grid-cols-2 h-full w-full overflow-y-auto">
        <div id="left" class="h-full w-full flex flex-col border-right items-center justify-center py-8 px-6">
          <ContactForm
            v-model:name="name"
            v-model:email="email"
            v-model:message="message"
          />
        </div>

        <div id="right" class="h-full w-full hidden lg:flex overflow-hidden">
          <div class="form-content">
            <FormContentCode :name="name" :email="email" :message="message" />
          </div>
        </div>
      </div>

    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const { content, text } = usePortfolio()
const contact = computed(() => content.value.contacts)

const name = ref('')
const email = ref('')
const message = ref('')
const contactsOpen = ref(true)
const findMeOpen = ref(true)
</script>

<style scoped>
.arrow {
  transition: transform 0.15s ease;
  margin-right: 10px;
  width: 9px;
  height: 9px;
}

.arrow.open {
  transform: rotate(90deg);
}

.submenu {
  display: flex;
  flex-direction: column;
}

.submenu .title {
  display: flex;
  align-items: center;
  padding: 10px 25px;
  cursor: pointer;
}

.submenu .title h3 {
  @apply font-fira_regular;
  color: white;
  font-size: 14px;
}

.link {
  display: flex;
  align-items: center;
  padding: 5px 25px;
}

.link img {
  width: 15px;
  height: 15px;
  margin-right: 10px;
  flex-shrink: 0;
}

#links {
  padding: 8px 0px;
}

.form-content {
  padding: 60px 36px 24px 48px;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  font-size: 14px;
}

@media (min-width: 1024px) {
  .submenu .title {
    border-bottom: 1px solid #1E2D3D;
    padding: 0px 25px;
    height: 35px;
  }
}
</style>
