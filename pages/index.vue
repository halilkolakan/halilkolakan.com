<template>
  <main id="hello">
    <!-- gradients -->
    <div class="css-blurry-gradient-blue"></div>
    <div class="css-blurry-gradient-green"></div>

    <section class="hero">
      <div class="head">
        <span>
          {{ text.hello }}
        </span>
        <h1>{{ config.name }}</h1>
        <span class="diple flex items-center">
          &gt;&nbsp;
          <h2 class="line-1 anim-typewriter max-w-fit">{{ config.role }}</h2>
        </span>
      </div>

      <div id="info">
        <p class="profile-lead">{{ text.profileLead }}</p>
        <p class="profile-detail">{{ text.profileDetail }}</p>
        <p class="focus-line">{{ text.focus }}</p>
        <div class="hero-actions">
          <NuxtLink class="hero-action primary" to="/projects">{{ text.navigation.projects }}</NuxtLink>
          <a class="hero-action accent" :href="config.cvUrl" target="_blank" rel="noopener noreferrer">
            {{ text.downloadCv }}
          </a>
          <NuxtLink class="hero-action" to="/contact-me">{{ text.contactMe }}</NuxtLink>
          <NuxtLink class="hero-action" to="/about-me">{{ text.viewProfile }}</NuxtLink>
        </div>
      </div>
    </section>

    <section class="game hidden lg:flex">
      <ClientOnly>
        <SnakeGame />
      </ClientOnly>
    </section>
  </main>
</template>

<script setup>
const { content: config, text } = usePortfolio()
</script>

<style scoped>
#hello {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  height: 100%;
  min-height: 0;
  width: 100%;
  flex: 1 1 auto;
  padding: 2rem clamp(1.5rem, 6vw, 10rem);
  overflow: auto;
  position: relative;
}

.hero {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex: 1 1 520px;
  min-width: 0;
  z-index: 20;
}

.game {
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  z-index: 20;
}

#hello .head span {
  font-size: 18px;
  line-height: 1.2;
  color: #E5E9F0;
  font-family: 'Fira Code Retina';
}

#hello .head h1 {
  font-size: clamp(2.25rem, 1.5rem + 2.4vw, 3.75rem);
  line-height: 1.08;
  color: #E5E9F0;
  font-family: 'Fira Code Regular';
  padding-top: 0.85rem;
  padding-bottom: 0.85rem;
}

#hello .head h2,
#hello .head .diple {
  font-size: clamp(1.15rem, 0.85rem + 1.1vw, 1.85rem);
  line-height: 1.25;
  color: #4D5BCE;
  font-family: 'Fira Code Retina';
}

.head {
  padding-bottom: 2rem;
}

#info {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding-block: 1rem;
  font-size: 14px;
}

.profile-lead,
.profile-detail,
.focus-line {
  max-width: 600px;
  font-family: 'Fira Code Retina';
  line-height: 1.65;
}

.profile-lead {
  color: #E5E9F0;
  font-size: 16px;
}

.profile-detail {
  color: #8da9c6;
  font-size: 13.5px;
}

.focus-line {
  color: #43D9AD;
  font-size: 12.5px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 18px;
}

.hero-action {
  border: 1px solid #1E2D3D;
  border-radius: 6px;
  padding: 10px 14px;
  color: #E5E9F0;
  font-family: 'Fira Code Retina';
  font-size: 12px;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.hero-action:hover,
.hero-action.primary {
  background-color: #1E2D3D;
  border-color: #607B96;
}

.hero-action.accent {
  border-color: #43D9AD;
  color: #43D9AD;
}

.hero-action.accent:hover {
  background-color: rgba(67, 217, 173, 0.14);
  border-color: #43D9AD;
}

.css-blurry-gradient-blue {
  position: fixed;
  bottom: 20%;
  right: 8%;
  width: 360px;
  height: 360px;
  border-radius: 100% 50% 100% 0%;
  rotate: 10deg;
  filter: blur(80px);
  background: radial-gradient(circle at 50% 50%, rgba(77, 91, 206, 1), rgba(76, 0, 255, 0));
  opacity: 0.55;
  z-index: 10;
  pointer-events: none;
}

.css-blurry-gradient-green {
  position: fixed;
  top: 14%;
  right: 32%;
  width: 340px;
  height: 340px;
  border-radius: 100% 0% 0% 0%;
  rotate: 20deg;
  filter: blur(90px);
  background: radial-gradient(circle at 50% 50%, rgba(67, 217, 173, 1), rgba(76, 0, 255, 0));
  opacity: 0.45;
  z-index: 10;
  pointer-events: none;
}

.line-1 {
  width: fit-content;
  border-right: 3px solid rgba(255, 255, 255, 0.75);
  white-space: nowrap;
  overflow: hidden;
  padding-right: 2px;
}

.anim-typewriter {
  animation: typewriter 3s steps(32) 0.5s 1 normal both,
    blinkTextCursor 800ms steps(32) infinite normal;
}

@keyframes typewriter {
  from { width: 0; }
  to { width: 100%; }
}

@keyframes blinkTextCursor {
  from { border-right-color: rgba(255, 255, 255, 0.75); }
  to { border-right-color: transparent; }
}

@media (max-width: 768px) {
  #hello {
    align-items: flex-start;
    padding: 1.5rem 1.25rem 2rem;
  }

  .head {
    padding-bottom: 1.25rem;
  }

  #hello .head h2,
  #hello .head .diple {
    color: #43D9AD;
  }

  .line-1 {
    white-space: normal;
    border-right: 0;
    animation: none;
  }

  .hero-action {
    flex: 1 1 calc(50% - 6px);
    text-align: center;
  }
}
</style>
