<template>
    <header id="navbar" class="w-full hidden lg:flex flex-col">
      <nav class="w-full flex justify-between border-bot">
          <div class="flex">
            <NuxtLink id="nav-logo" to="/">
              {{ content.logo_name }}
            </NuxtLink>

            <NuxtLink id="nav-link" to="/" :class="{ active: isActive('/') }">
              _{{ text.navigation.hello }}
            </NuxtLink>
  
            <NuxtLink id="nav-link" to="/about-me" :class="{ active: isActive('/about-me') }">
              _{{ text.navigation.about }}
            </NuxtLink>
  
            <NuxtLink id="nav-link" to="/projects" :class="{ active: isActive('/projects') }">
              _{{ text.navigation.projects }}
            </NuxtLink>
          </div>

          <div id="nav-link-contact" class="flex items-center">
            <NuxtLink class="contact-link" to="/contact-me" :class="{ active: isActive('/contact-me')} ">
              _{{ text.navigation.contact }}
            </NuxtLink>
            <button class="language-toggle" type="button" @click="setLocale(locale === 'tr' ? 'en' : 'tr')">
              {{ locale === 'tr' ? 'English' : 'Türkçe' }}
            </button>
          </div>
      
      </nav>

    </header>

</template>

<script setup>
const { locale, content, text, setLocale } = usePortfolio();

const isActive = (route) => {
  return route === useRoute().path;
}

</script>

<script>
export default {
  name: 'AppHeader',
};
</script>

<style>

#nav-link {
  border-right: 1px solid #1E2D3D;
  @apply text-menu-text font-fira_retina px-6 h-full flex items-center;
}

#nav-link-contact {
  border-left: 1px solid #1E2D3D;
}

#nav-link:hover, #nav-link-contact:hover, .contact-link:hover, .language-toggle:hover {
  background-color: #1e2d3d74;
  color: white;
}

.contact-link {
  @apply text-menu-text font-fira_retina px-6 h-full flex items-center;
}

#nav-logo {
  border-right: 1px solid #1E2D3D;
  @apply text-menu-text font-fira_retina px-6 h-full flex items-center;
}

#nav-logo:hover {
  background-color: #1e2d3d74;
  color: white;
}

#nav-link.router-link-active, .contact-link.router-link-active {
  border-bottom: 2px solid #FEA55F;
  color: white;
}

#nav-logo.router-link-active {
  border-right: 1px solid #1E2D3D;
  border-bottom: none;
  @apply text-menu-text;
}

#navbar > nav {
  height: 45px;
  font-size: 13px;
}

.language-toggle {
  height: 100%;
  padding: 0 1rem;
  border-left: 1px solid #1E2D3D;
  color: #607B96;
  font-family: 'Fira Code Retina';
}

.language-toggle:hover {
  color: white;
  background-color: #1e2d3d74;
}

</style>

