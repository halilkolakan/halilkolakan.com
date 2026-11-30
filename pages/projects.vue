<template>
  <main class="flex flex-col flex-auto lg:flex-row overflow-hidden">

    <div id="mobile-page-title">
      <h2>_{{ text.navigation.projects }}</h2>
    </div>

    <!-- section title (mobile) -->
    <div id="section-content-title" class="flex lg:hidden cursor-pointer" @click="showFilters = !showFilters">
      <img :class="showFilters ? 'section-arrow rotate-90' : 'section-arrow'" src="/icons/arrow.svg" alt="" />
      <span class="font-fira_regular text-white text-sm">{{ text.navigation.projects }}</span>
    </div>

    <div
      v-if="showFilters"
      id="filter-menu"
      class="w-full flex-col border-right font-fira_regular text-menu-text lg:flex"
    >
      <!-- title -->
      <div id="section-content-title" class="hidden lg:flex items-center min-w-full">
        <img id="section-arrow-menu" src="/icons/arrow.svg" alt="" class="section-arrow mx-3 open" />
        <p class="font-fira_regular text-white text-sm">{{ text.navigation.projects }}</p>
      </div>

      <!-- filter menu -->
      <nav id="filters" class="w-full flex-col">
        <div v-for="tech in techs" :key="tech" class="flex items-center py-2">
          <input
            type="checkbox"
            :id="'tech-' + tech"
            :checked="selectedTechs.includes(tech)"
            @change="toggleTech(tech)"
          />
          <span class="tech-mark mx-3" :class="{ active: selectedTechs.includes(tech) }">&gt;</span>
          <label
            :for="'tech-' + tech"
            class="cursor-pointer select-none"
            :class="{ 'text-white': selectedTechs.includes(tech) }"
          >
            {{ tech }}
          </label>
        </div>
      </nav>
    </div>

    <!-- content -->
    <div class="flex flex-col w-full overflow-hidden">
      <!-- windows tab -->
      <div class="tab-height w-full hidden lg:flex border-bot items-center">
        <div class="flex items-center border-right h-full">
          <p v-for="filter in displayFilters" :key="filter" class="font-fira_regular text-menu-text text-sm px-3">
            {{ filter }};
          </p>
          <button
            v-if="selectedTechs.length"
            type="button"
            class="p-2 hover:opacity-80"
            aria-label="Clear filters"
            @click="clearFilters"
          >
            <img src="/icons/close.svg" alt="" class="w-3 h-3" />
          </button>
          <img v-else src="/icons/close.svg" alt="" class="m-3 opacity-50" />
        </div>
      </div>

      <!-- windows tab mobile -->
      <div id="tab" class="flex lg:hidden items-center">
        <span class="text-white">// </span>
        <p class="font-fira_regular text-white text-sm px-3">{{ text.navigation.projects }}</p>
        <span class="text-menu-text">/ </span>
        <p v-for="filter in displayFilters" :key="filter" class="font-fira_regular text-menu-text text-sm px-2">
          {{ filter }};
        </p>
      </div>

      <!-- projects -->
      <div
        id="projects-case"
        class="w-full h-full overflow-y-auto"
        :class="filteredProjects.length ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' : 'flex items-center justify-center'"
      >
        <div
          v-if="!filteredProjects.length"
          id="not-found"
          class="flex flex-col font-fira_retina text-menu-text my-5 justify-center items-center text-center"
        >
          <span class="text-4xl pb-3">X__X</span>
          <span class="text-white text-xl pb-2">{{ text.noProjects }}</span>
        </div>

        <ProjectCard
          v-for="(project, idx) in filteredProjects"
          :key="project.title"
          :index="idx"
          :project="project"
        />
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const { content: config, text } = usePortfolio()

const techs = [
  'TypeScript',
  'Next.js',
  'React Native',
  'Expo',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'Docker',
  'C#',
  '.NET 8',
  'Cloudflare',
  'SEO',
]

const selectedTechs = ref([])
const showFilters = ref(true)

const displayFilters = computed(() => (selectedTechs.value.length ? selectedTechs.value : ['all']))

const filteredProjects = computed(() => {
  const list = Object.values(config.value.projects || {})
  if (!selectedTechs.value.length) return list
  return list.filter((project) =>
    selectedTechs.value.some((filter) => (project.tech || []).includes(filter))
  )
})

function toggleTech(tech) {
  if (selectedTechs.value.includes(tech)) {
    selectedTechs.value = selectedTechs.value.filter((item) => item !== tech)
  } else {
    selectedTechs.value = [...selectedTechs.value, tech]
  }
}

function clearFilters() {
  selectedTechs.value = []
}
</script>

<style scoped>
#filters {
  padding: 10px 25px;
}

#tab {
  padding: 20px 25px 5px;
  flex-wrap: wrap;
}

.tech-mark {
  opacity: 0.4;
  transition: opacity 0.15s ease, color 0.15s ease;
}

.tech-mark.active {
  opacity: 1;
  color: #43D9AD;
}

.section-arrow.open {
  transform: rotate(90deg);
}

input[type="checkbox"] {
  appearance: none;
  background-color: transparent;
  width: 1.15em;
  height: 1.15em;
  border: 2px solid currentColor;
  border-radius: 0.15em;
  margin-top: 1px;
  flex-shrink: 0;
}

input[type="checkbox"]:checked {
  background-color: currentColor;
  background-image: url("data:image/svg+xml;utf8,<svg width='13' height='10' viewBox='0 0 13 10' fill='none' xmlns='http://www.w3.org/2000/svg'><path d='M5.38587 7.2802L11.9718 0.693573L12.9856 1.70668L5.38587 9.30641L0.826172 4.74671L1.83928 3.73361L5.38587 7.2802Z' fill='white'/></svg>");
  background-repeat: no-repeat;
  background-position: center;
}

input[type="checkbox"]:hover {
  cursor: pointer;
  box-shadow: #607b968b 0px 0px 0px 2px;
}

#projects-case {
  padding: 24px 25px 48px;
}

@media (min-width: 768px) {
  #projects-case {
    padding: 36px 40px 48px;
  }
}

@media (min-width: 1350px) {
  #projects-case {
    padding: 40px 64px 48px;
  }
}
</style>
