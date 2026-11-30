<template>
  <div id="mobile-menu" class="w-full z-10 lg:hidden">

    <!-- header -->
    <div id="mobile-header" class="w-full h-16 flex justify-between items-center">
      <NuxtLink class="text-menu-text font-fira_retina flex h-full items-center mx-5" to="/" @click="closeMenu">
        {{ content.logo_name }}
      </NuxtLink>
      <div class="flex items-center gap-3 mr-5">
        <button
          type="button"
          class="text-xs font-fira_retina text-menu-text border border-[#1E2D3D] rounded px-2.5 py-1 hover:text-white"
          @click="setLocale(locale === 'tr' ? 'en' : 'tr')"
        >
          {{ locale === 'tr' ? 'EN' : 'TR' }}
        </button>
        <button type="button" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="toggleMobileMenu">
          <img v-if="!menuOpen" src="/icons/burger.svg" alt="Open menu" class="w-5 h-5" />
          <img v-else src="/icons/burger-close.svg" alt="Close menu" class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- mobile menu -->
    <div v-show="menuOpen" id="menu" class="bg-mobile-menu-blue z-10">
      <NuxtLink id="nav-link-mobile" to="/" :class="{ active: isActive('/') }" @click="closeMenu">
        _{{ text.navigation.hello }}
      </NuxtLink>

      <NuxtLink id="nav-link-mobile" to="/about-me" :class="{ active: isActive('/about-me') }" @click="closeMenu">
        _{{ text.navigation.about }}
      </NuxtLink>

      <NuxtLink id="nav-link-mobile" to="/projects" :class="{ active: isActive('/projects') }" @click="closeMenu">
        _{{ text.navigation.projects }}
      </NuxtLink>

      <NuxtLink id="nav-link-mobile" to="/contact-me" :class="{ active: isActive('/contact-me') }" @click="closeMenu">
        _{{ text.navigation.contact }}
      </NuxtLink>

      <a
        id="nav-link-mobile"
        :href="content.cvUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="text-greenfy"
        @click="closeMenu"
      >
        _{{ text.downloadCv }}
      </a>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const { locale, content, text, setLocale } = usePortfolio()
const currentRoute = useRoute()
const menuOpen = ref(false)

function toggleMobileMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

const isActive = (route) => route === currentRoute.path
</script>

<style>
#mobile-header {
  border-bottom: 1px solid #1E2D3D;
}

#nav-link-mobile {
  border-bottom: 1px solid #1E2D3D;
  @apply text-menu-text font-fira_retina px-6 py-4 flex items-center;
}

#nav-link-mobile.active {
  color: white;
}
</style>
