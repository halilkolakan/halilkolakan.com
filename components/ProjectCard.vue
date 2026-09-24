<template>
    <div id="project" :class="{ 'project-featured': project.featured }" class="lg:mx-5">

        <span class="flex text-sm my-3">
            <h3 class="text-purplefy font-fira_bold mr-3">Project {{ index + 1 }}</h3>
            <h4 class="font-fira_retina text-menu-text"> // {{ project.title }}</h4>
        </span>

        <div id="project-card" class="flex flex-col">
            <div id="window">
                <div v-if="project.tech.length" class="absolute right-3 top-3 flex flex-wrap justify-end gap-1">
                <span v-for="tech in project.tech" :key="tech" class="tech-label">{{ tech }}</span>
                </div>
                <div v-else class="project-placeholder">
                  <span class="project-category">{{ project.category }}</span>
                  <strong>{{ project.title }}</strong>
                </div>
                <img v-if="project.img" id="showcase" :src="project.img" :alt="project.title" class="">
            </div>

            <div class="pb-8 pt-6 px-6 border-top">
                <p class="project-category mb-3">{{ project.category }}</p>
                <p class="text-menu-text font-fira_retina text-sm mb-5">
                {{ project.description }}
                </p>
                <ul class="project-highlights">
                  <li v-for="highlight in project.highlights" :key="highlight">{{ highlight }}</li>
                </ul>
                <div class="project-footer">
                  <span class="project-status">{{ project.status }}</span>
                  <div class="project-links">
                    <a v-for="link in (project.links || (project.url ? [{ label: text.viewProject, url: project.url }] : []))" :key="link.url" id="view-button" :href="link.url" target="_blank" rel="noopener noreferrer" class="text-white font-fira_retina py-2 px-4 w-fit text-xs rounded-lg">
                      {{ link.label }}
                    </a>
                  </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const { project, key, index } = defineProps(['project', 'key', 'index'])
const { text } = usePortfolio()
</script>

<style scoped>
#project {
  min-width: 400px;
  margin-bottom: 5px;
}

#project-card {
  border: 1px solid #1E2D3D;
  background-color: #011221;
  border-radius: 15px;
  max-width: 400px;
}

#window {
  max-height: 120px;
  position: relative;
  overflow: hidden;
}

#showcase {
  border-top-right-radius: 15px;
  border-top-left-radius: 15px;
}

.project-placeholder {
  min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #607B96;
  font-family: 'Fira Code Retina';
  font-size: 12px;
}

.project-placeholder strong {
  margin-top: 8px;
  color: #E5E9F0;
  font-size: 16px;
}

.project-category {
  color: #43D9AD;
  font-family: 'Fira Code Retina';
  font-size: 11px;
  line-height: 1.5;
}

.project-highlights {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 0 20px;
  padding-left: 18px;
  color: #8da9c6;
  font-family: 'Fira Code Retina';
  font-size: 11px;
  line-height: 1.6;
}

.project-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.project-status {
  color: #607B96;
  font-family: 'Fira Code Retina';
  font-size: 10px;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tech-label {
  padding: 0.25rem 0.4rem;
  color: #E5E9F0;
  background: #1E2D3D;
  border-radius: 3px;
  font-family: 'Fira Code Retina';
  font-size: 10px;
}

@media (max-width: 768px) {
  #project {
    min-width: 100%;
  }
}

@media (min-width: 768px) {
  #project {
    width: 100%;
    min-width: 100%;
    padding-inline: 5px;
  }
}

@media (min-width: 1024px) {
  .project-featured {
    grid-column: span 2;
  }

  .project-featured #project-card {
    max-width: none;
  }

  .project-featured #window {
    min-height: 150px;
  }
}

@media (min-width: 1350px) {
  #project {
    width: 100%;
    min-width: 100%;
    padding-inline: 20px;
  }
}

</style>