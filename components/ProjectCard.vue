<template>
  <article class="project-wrapper" :class="{ 'project-featured': project.featured }">
    <div class="project-heading">
      <h3 class="text-purplefy font-fira_bold mr-2 shrink-0">{{ text.projectLabel }} {{ index + 1 }}</h3>
      <h4 class="font-fira_retina text-menu-text truncate">// {{ project.title }}</h4>
    </div>

    <div class="project-card">
      <div class="project-window" :style="{ '--accent': project.accent || '#43D9AD' }">
        <img v-if="project.img" class="project-showcase" :src="project.img" :alt="project.title" loading="lazy" />
        <div v-else class="project-banner">
          <div class="banner-bar">
            <span class="dot dot-red"></span>
            <span class="dot dot-yellow"></span>
            <span class="dot dot-green"></span>
            <span class="banner-slug">{{ project.title.toLocaleLowerCase('tr-TR').replaceAll(' ', '-') }}</span>
          </div>
          <div class="banner-body">
            <span class="banner-category">{{ project.category }}</span>
            <strong class="banner-title">{{ project.title }}</strong>
          </div>
        </div>
      </div>

      <div class="project-body">
        <div v-if="project.tech && project.tech.length" class="tech-list">
          <span v-for="tech in project.tech" :key="tech" class="tech-label">{{ tech }}</span>
        </div>

        <p class="project-description">
          {{ project.description }}
        </p>

        <ul v-if="project.highlights && project.highlights.length" class="project-highlights">
          <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
        </ul>

        <footer class="project-footer">
          <span class="project-status">{{ project.status }}</span>
          <div class="project-links">
            <a
              v-for="link in resolvedLinks"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener noreferrer"
              class="view-button"
            >
              {{ link.label }}
            </a>
          </div>
        </footer>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, required: true },
})

const { text } = usePortfolio()

const resolvedLinks = computed(() => {
  if (props.project.links?.length) return props.project.links
  if (props.project.url) return [{ label: text.value.viewProject, url: props.project.url }]
  return []
})
</script>

<style scoped>
.project-wrapper {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
}

.project-heading {
  display: flex;
  align-items: baseline;
  font-size: 0.875rem;
  margin: 0.75rem 0;
  min-width: 0;
}

.project-card {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  border: 1px solid #1E2D3D;
  background-color: #011221;
  border-radius: 15px;
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.project-card:hover {
  border-color: #3c5670;
}

.project-window {
  position: relative;
  min-height: 126px;
  background:
    radial-gradient(circle at 85% 20%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 60%),
    linear-gradient(135deg, #021a2d 0%, #011221 100%);
  border-bottom: 1px solid #1E2D3D;
}

.project-showcase {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.project-banner {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 126px;
  padding: 12px 16px 16px;
}

.banner-bar {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  opacity: 0.85;
}

.dot-red { background: #E99287; }
.dot-yellow { background: #FEA55F; }
.dot-green { background: #43D9AD; }

.banner-slug {
  margin-left: 8px;
  font-family: 'Fira Code Retina';
  font-size: 11px;
  color: #607B96;
}

.banner-body {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 14px;
}

.banner-category {
  color: var(--accent);
  font-family: 'Fira Code Retina';
  font-size: 11px;
  line-height: 1.4;
}

.banner-title {
  color: #E5E9F0;
  font-family: 'Fira Code Bold';
  font-size: 1.15rem;
  line-height: 1.25;
}

.project-body {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  padding: 1.25rem 1.35rem 1.5rem;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}

.tech-label {
  padding: 0.2rem 0.45rem;
  color: #E5E9F0;
  background: #142536;
  border: 1px solid #1E2D3D;
  border-radius: 4px;
  font-family: 'Fira Code Retina';
  font-size: 10px;
}

.project-description {
  color: #8da9c6;
  font-family: 'Fira Code Retina';
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 12px;
}

.project-highlights {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 0 0 18px;
  padding-left: 16px;
  color: #6f8ca8;
  font-family: 'Fira Code Retina';
  font-size: 11.5px;
  line-height: 1.55;
  list-style: disc;
}

.project-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.project-status {
  color: #607B96;
  font-family: 'Fira Code Retina';
  font-size: 11px;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.view-button {
  background-color: #1C2B3A;
  color: #ffffff;
  font-family: 'Fira Code Retina';
  padding: 0.5rem 0.9rem;
  font-size: 12px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.view-button:hover {
  background-color: #263B50;
}

@container (min-width: 520px) {
  .banner-title {
    font-size: 1.35rem;
  }
}

@media (min-width: 1024px) {
  .project-featured {
    grid-column: span 2;
  }
}
</style>
