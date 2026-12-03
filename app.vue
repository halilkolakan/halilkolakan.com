<template>
  <MobileMenu />
  <AppHeader />
  <NuxtPage />
  <AppFooter />
</template>

<script setup>
const route = useRoute()
const { locale, content } = usePortfolio()
const siteUrl = 'https://halilkolakan.com'

const pageNames = {
  tr: {
    '/': 'Ana Sayfa',
    '/about-me': 'Hakkımda',
    '/projects': 'Projeler',
    '/contact-me': 'İletişim',
    '/links': 'Linkler & Hizmetler',
  },
  en: {
    '/': 'Home',
    '/about-me': 'About',
    '/projects': 'Projects',
    '/contact-me': 'Contact',
    '/links': 'Links & Services',
  },
}

useHead(() => {
  const names = pageNames[locale.value] || pageNames.tr
  const pageName = names[route.path] || (locale.value === 'en' ? 'Page' : 'Sayfa')
  const title = `${pageName} | ${content.value.name}`

  return {
    htmlAttrs: { lang: locale.value },
    title,
    meta: [
      { name: 'description', content: content.value.metaDescription },
      { property: 'og:title', content: title },
      { property: 'og:description', content: content.value.metaDescription },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: content.value.metaDescription },
    ],
    link: [
      { rel: 'canonical', href: `${siteUrl}${route.path === '/' ? '' : route.path}` },
    ],
  }
})
</script>
