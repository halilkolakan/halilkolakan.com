<template>
  <main class="min-h-screen bg-blue-background text-hello-name font-fira_regular px-4 py-12 md:py-16">
    <div class="max-w-2xl mx-auto">
      <div class="text-center mb-10">
        <span class="inline-block text-xs tracking-widest uppercase px-3 py-1 rounded-full border border-greenfy/40 bg-greenfy/10 text-greenfy mb-4">
          // Full-Stack · React Native · AI Automation
        </span>
        <h1 class="text-3xl md:text-4xl font-fira_bold text-white mb-3">
          Halil Kolakan
        </h1>
        <p class="text-sm md:text-base text-hello-gray max-w-lg mx-auto leading-relaxed">
          Building zero-cost AI workflow automations, self-hosted Reels/Shorts engines, and production web &amp; mobile apps (150+ sites deployed).
        </p>
      </div>

      <section class="mb-8">
        <h2 class="text-xs uppercase tracking-widest text-purplefy mb-3">
          01 // Hire Me on Fiverr (Safe Escrow Checkout)
        </h2>
        <div class="space-y-3">
          <a
            v-for="gig in fiverrGigs"
            :key="gig.url"
            :href="gig.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group flex items-center justify-between gap-4 p-4 rounded-xl border border-neon-blue-s bg-dark-background/80 hover:border-greenfy transition-all duration-150"
          >
            <div>
              <div class="flex items-center gap-2 mb-1">
                <span class="text-xs px-2 py-0.5 rounded bg-greenfy/15 text-greenfy font-fira_semibold">
                  {{ gig.price }}
                </span>
                <span class="font-fira_semibold text-white group-hover:text-greenfy transition-colors">
                  {{ gig.title }}
                </span>
              </div>
              <p class="text-xs text-hello-gray">{{ gig.subtitle }}</p>
            </div>
            <span class="text-greenfy text-lg shrink-0 group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </section>

      <section class="mb-8">
        <h2 class="text-xs uppercase tracking-widest text-codeline-link mb-3">
          02 // Self-Hosted Tools &amp; Blueprints
        </h2>
        <div class="p-5 rounded-xl border border-codeline-link/40 bg-dark-background/90">
          <div class="flex items-center justify-between gap-3 mb-2">
            <h3 class="font-fira_bold text-white text-base">
              AutoShorts Engine + 6 Production n8n AI Workflows
            </h3>
            <span class="text-xs px-2.5 py-1 rounded-full bg-codeline-link/20 text-codeline-link font-fira_semibold shrink-0">
              $0/mo Stack
            </span>
          </div>
          <p class="text-xs md:text-sm text-hello-gray mb-4 leading-relaxed">
            Generate crisp 9:16 YouTube Shorts, Reels &amp; TikTok videos locally with free neural voice, synced captions, and 6 import-ready n8n business workflows.
          </p>
          <div class="flex flex-wrap gap-3">
            <a
              href="https://kolakann.gumroad.com/l/autoshorts-n8n-bundle"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-xs md:text-sm font-fira_semibold px-4 py-2 rounded-lg bg-greenfy text-dark-background hover:opacity-90 transition-opacity"
            >
              Get Instant Download ($29) →
            </a>
            <a
              href="https://www.fiverr.com/s/odQvWZV"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-xs md:text-sm font-fira_semibold px-4 py-2 rounded-lg border border-greenfy/50 text-greenfy hover:bg-greenfy/10 transition-colors"
            >
              Or Hire Custom Setup on Fiverr
            </a>
          </div>
        </div>
      </section>

      <section>
        <h2 class="text-xs uppercase tracking-widest text-menu-text mb-3">
          03 // Portfolio, Code &amp; Resume
        </h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NuxtLink
            to="/projects"
            class="p-3.5 rounded-xl border border-neon-blue-s bg-dark-background/70 hover:border-purplefy text-center text-sm text-hello-name hover:text-white transition-colors"
          >
            Featured Projects
          </NuxtLink>
          <a
            href="https://github.com/halilkolakan"
            target="_blank"
            rel="noopener noreferrer"
            class="p-3.5 rounded-xl border border-neon-blue-s bg-dark-background/70 hover:border-purplefy text-center text-sm text-hello-name hover:text-white transition-colors"
          >
            GitHub Profile
          </a>
          <a
            href="/cv/Halil_Kolakan_CV_EN.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="p-3.5 rounded-xl border border-neon-blue-s bg-dark-background/70 hover:border-purplefy text-center text-sm text-hello-name hover:text-white transition-colors"
          >
            Download CV (EN)
          </a>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
const fiverrGigs = [
  {
    title: 'Custom n8n, Make & OpenAI AI Workflows',
    subtitle: 'Lead bots, CRM sync, email/WhatsApp automation & custom Node.js code nodes',
    price: 'From $90',
    url: 'https://www.fiverr.com/s/X0om2PG',
  },
  {
    title: 'React Native, Next.js & Supabase Bug Fixes',
    subtitle: 'Fast TypeScript debugging, Expo fixes, Supabase Auth/RLS & new features',
    price: 'From $35',
    url: 'https://www.fiverr.com/s/2pArKVV',
  },
  {
    title: 'Cloudflare DNS, SSL, cPanel Migration & GTM',
    subtitle: 'Zero-downtime migration, HTTPS security, speed & Google Ads tracking (150+ sites)',
    price: 'From $25',
    url: 'https://www.fiverr.com/s/aezperG',
  },
  {
    title: 'Automated AI Shorts, Reels & TikTok Bot',
    subtitle: 'Self-hosted 9:16 video engine with free neural voice, synced captions & n8n',
    price: 'From $90',
    url: 'https://www.fiverr.com/s/odQvWZV',
  },
]
</script>
