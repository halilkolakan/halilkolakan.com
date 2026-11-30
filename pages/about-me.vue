<template>
  <main id="about-me" class="page">

    <div id="mobile-page-title">
      <h2>_{{ text.navigation.about }}</h2>
    </div>

    <div id="page-menu" class="w-full flex">

      <!-- DESKTOP section icons -->
      <div id="sections">
        <div
          id="section-icon"
          v-for="section in config.about.sections"
          :key="section.title"
          :class="{ active: isSectionActive(section.title) }"
        >
          <img
            :id="'section-icon-' + section.title"
            :src="section.icon"
            :alt="section.title + '-section'"
            @click="focusCurrentSection(section)"
          />
        </div>
      </div>

      <!-- focused section content -->
      <div id="section-content" class="hidden lg:block w-full h-full border-right">

        <!-- title -->
        <div id="section-content-title" class="hidden lg:flex items-center min-w-full">
          <img id="section-arrow-menu" src="/icons/arrow.svg" alt="" class="section-arrow mx-3 open" />
          <p class="font-fira_regular text-white text-sm">{{ config.about.sections[currentSection]?.title }}</p>
        </div>

        <!-- folders -->
        <div>
          <div
            v-for="(folderItem, key, index) in config.about.sections[currentSection]?.info"
            :key="key"
            class="grid grid-cols-2 items-center my-2 font-fira_regular text-menu-text"
            @click="focusCurrentFolder(folderItem)"
          >
            <div class="flex col-span-2 hover:text-white hover:cursor-pointer items-center">
              <img id="diple" src="/icons/diple.svg" alt="" :class="{ open: isOpen(folderItem.title) }" />
              <img :src="'/icons/folder' + ((index % 4) + 1) + '.svg'" alt="" class="mr-3" />
              <p :id="folderItem.title" :class="{ active: isActive(folderItem.title) }">{{ key }}</p>
            </div>
            <div v-if="folderItem.files !== undefined" class="col-span-2">
              <div
                v-for="(file, fileKey) in folderItem.files"
                :key="fileKey"
                class="hover:text-white hover:cursor-pointer flex items-center my-2"
              >
                <img src="/icons/markdown.svg" alt="" class="ml-8 mr-3" />
                <p class="text-xs">{{ fileKey }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- contact -->
        <div id="section-content-title-contact" class="flex items-center min-w-full border-top">
          <img id="section-arrow-menu" src="/icons/arrow.svg" alt="" class="section-arrow mx-3 open" />
          <p class="font-fira_regular text-white text-sm">{{ config.contacts.direct.title }}</p>
        </div>
        <div id="contact-sources" class="hidden lg:flex lg:flex-col my-2 pr-2">
          <div
            v-for="(source, key) in config.contacts.direct.sources"
            :key="key"
            class="flex min-w-0 items-center mb-2"
          >
            <img :src="'/icons/' + key + '.svg'" alt="" class="mx-3 w-4 h-4 shrink-0" />
            <a
              v-if="key === 'email'"
              :href="`mailto:${source}`"
              class="min-w-0 text-xs font-fira_retina text-menu-text hover:text-white truncate"
              :title="source"
            >
              {{ source }}
            </a>
            <a
              v-else-if="key === 'phone'"
              :href="`tel:${source.replaceAll(' ', '')}`"
              class="min-w-0 text-xs font-fira_retina text-menu-text hover:text-white"
            >
              {{ source }}
            </a>
            <a
              v-else-if="key === 'website'"
              :href="`https://${source}`"
              target="_blank"
              rel="noopener noreferrer"
              class="min-w-0 text-xs font-fira_retina text-menu-text hover:text-white"
            >
              {{ source }}
            </a>
            <span v-else class="min-w-0 text-xs font-fira_retina text-menu-text">{{ source }}</span>
          </div>
          <div class="flex min-w-0 items-center mt-1 mb-2">
            <img src="/icons/link.svg" alt="" class="mx-3 w-4 h-4 shrink-0" />
            <a
              :href="config.cvUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="min-w-0 text-xs font-fira_retina text-greenfy hover:underline"
            >
              {{ text.downloadCv }}
            </a>
          </div>
        </div>

      </div>

      <!-- mobile -->
      <div id="section-content" class="lg:hidden w-full font-fira_regular">
        <div v-for="section in config.about.sections" :key="section.title">
          <!-- section title (mobile) -->
          <div
            id="section-content-title"
            class="flex lg:hidden mb-1 cursor-pointer"
            @click="toggleMobileSection(section)"
          >
            <img
              src="/icons/arrow.svg"
              alt=""
              class="section-arrow"
              :class="{ 'rotate-90': openMobileSections.includes(section.title) }"
            />
            <p class="text-white text-sm">{{ section.title }}</p>
          </div>

          <!-- folders -->
          <div v-show="openMobileSections.includes(section.title)" class="px-2">
            <div
              v-for="(folderItem, key, index) in config.about.sections[section.title]?.info"
              :key="key"
              class="grid grid-cols-2 items-center my-2 font-fira_regular text-menu-text hover:text-white hover:cursor-pointer"
              @click="focusCurrentFolder(folderItem)"
            >
              <div class="flex col-span-2 items-center">
                <img id="diple" src="/icons/diple.svg" alt="" />
                <img :src="'/icons/folder' + ((index % 4) + 1) + '.svg'" alt="" class="mr-3" />
                <p :class="{ active: isActive(folderItem.title) }">{{ key }}</p>
              </div>
              <div v-if="folderItem.files !== undefined" class="col-span-2">
                <div
                  v-for="(file, fileKey) in folderItem.files"
                  :key="fileKey"
                  class="hover:text-white hover:cursor-pointer flex items-center my-2"
                >
                  <img src="/icons/markdown.svg" alt="" class="ml-8 mr-3" />
                  <p class="text-xs">{{ fileKey }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- mobile contacts -->
        <div id="section-content-title" class="flex items-center min-w-full cursor-pointer" @click="mobileContactsOpen = !mobileContactsOpen">
          <img src="/icons/arrow.svg" alt="" class="section-arrow" :class="{ 'rotate-90': mobileContactsOpen }" />
          <p class="font-fira_regular text-white text-sm">{{ config.contacts.direct.title }}</p>
        </div>

        <div v-show="mobileContactsOpen" id="contacts">
          <div v-for="(source, key) in config.contacts.direct.sources" :key="key" class="flex items-center my-2">
            <img :src="'/icons/' + key + '.svg'" alt="" class="w-4 h-4" />
            <a v-if="key === 'email'" :href="`mailto:${source}`" class="font-fira_retina text-menu-text hover:text-white ml-4 text-xs">{{ source }}</a>
            <a v-else-if="key === 'phone'" :href="`tel:${source.replaceAll(' ', '')}`" class="font-fira_retina text-menu-text hover:text-white ml-4 text-xs">{{ source }}</a>
            <a v-else :href="`https://${source}`" target="_blank" rel="noopener noreferrer" class="font-fira_retina text-menu-text hover:text-white ml-4 text-xs">{{ source }}</a>
          </div>
        </div>
      </div>

    </div>
    <!-- MENU END -->

    <!-- content -->
    <div class="flex flex-col lg:grid lg:grid-cols-2 h-full w-full overflow-hidden">

      <div id="left" class="w-full flex flex-col border-right">

        <!-- windows tab desktop -->
        <div class="tab-height w-full hidden lg:flex border-bot items-center">
          <div class="flex items-center border-right h-full">
            <p class="font-fira_regular text-menu-text text-sm px-3">
              {{ config.about.sections[currentSection]?.title }} / {{ folder }}
            </p>
            <img src="/icons/close.svg" alt="" class="mx-3 opacity-60" />
          </div>
        </div>

        <!-- windows tab mobile -->
        <div id="tab-mobile" class="flex lg:hidden font-fira_retina">
          <span class="text-white">// </span>
          <h3 class="text-white px-2">{{ config.about.sections[currentSection]?.title }}</h3>
          <span class="text-menu-text">/ </span>
          <h3 class="text-menu-text pl-2">{{ config.about.sections[currentSection]?.info[folder]?.title }}</h3>
        </div>

        <!-- text -->
        <div id="commented-text" class="flex h-full w-full overflow-hidden">
          <div class="w-full h-full ml-5 mr-6 lg:my-5 overflow-y-auto pr-2">
            <CommentedText :text="config.about.sections[currentSection]?.info[folder]?.description || ''" />
          </div>
        </div>
      </div>

      <div id="right" class="max-w-full flex flex-col">
        <!-- windows tab -->
        <div class="tab-height w-full hidden lg:flex border-bot items-center px-4">
          <span class="font-fira_regular text-menu-text text-xs">// {{ text.codeShowcase }}</span>
        </div>

        <div id="gists-content" class="flex h-full overflow-hidden">
          <div id="gists" class="flex flex-col lg:px-6 lg:py-4 w-full overflow-y-auto gap-5">
            <h3 class="text-white lg:hidden mt-4 text-sm">// {{ text.codeShowcase }}</h3>

            <article v-for="snippet in config.snippets" :key="snippet.file" class="snippet-card">
              <header class="snippet-header">
                <div class="flex flex-col min-w-0">
                  <span class="snippet-title">{{ snippet.title }}</span>
                  <span class="snippet-file">{{ snippet.file }}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <span class="snippet-lang">{{ snippet.lang }}</span>
                  <a
                    :href="snippet.repo"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="snippet-link"
                  >
                    {{ text.viewRepo }} ↗
                  </a>
                </div>
              </header>
              <pre class="snippet-code"><code>{{ snippet.code }}</code></pre>
            </article>
          </div>
        </div>
      </div>

    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'

const { content: config, text } = usePortfolio()

const currentSection = ref('personal-info')
const folder = ref('bio')
const openMobileSections = ref(['personal-info'])
const mobileContactsOpen = ref(false)

const isActive = (title) => folder.value === title
const isSectionActive = (title) => currentSection.value === title
const isOpen = (title) => folder.value === title

function focusCurrentSection(section) {
  currentSection.value = section.title
  folder.value = Object.keys(section.info)[0]
}

function toggleMobileSection(section) {
  focusCurrentSection(section)
  if (openMobileSections.value.includes(section.title)) {
    openMobileSections.value = openMobileSections.value.filter((s) => s !== section.title)
  } else {
    openMobileSections.value = [...openMobileSections.value, section.title]
  }
}

function focusCurrentFolder(folderItem) {
  folder.value = folderItem.title
  if (!config.value.about.sections[currentSection.value]?.info[folderItem.title]) {
    const owner = Object.keys(config.value.about.sections).find(
      (section) => config.value.about.sections[section].info[folderItem.title]
    )
    if (owner) currentSection.value = owner
  }
}
</script>

<style scoped>
#sections {
  width: 5rem;
  height: 100%;
  display: none;
  border-right: 1px solid #1E2D3D;
}

@media (min-width: 1024px) {
  #sections {
    display: block;
  }
}

#section-icon {
  @apply my-6 hover:cursor-pointer flex justify-center;
  opacity: 0.4;
}

#section-icon.active,
#section-icon:hover {
  opacity: 1;
}

.tab-height {
  min-height: 35px;
  max-height: 35px;
}

#tab-mobile {
  padding: 20px 20px 0px 25px;
  align-items: flex-end;
}

#diple {
  @apply mx-3 w-2 max-w-fit;
}

.open {
  transform: rotate(90deg);
}

.active {
  color: white;
}

#right,
#left {
  height: 100%;
  overflow: hidden;
}

#gists-content {
  height: 100%;
  overflow: hidden;
}

.snippet-card {
  border: 1px solid #1E2D3D;
  background-color: #011221;
  border-radius: 12px;
  overflow: hidden;
}

.snippet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-bottom: 1px solid #1E2D3D;
  background-color: #011627;
}

.snippet-title {
  color: #E5E9F0;
  font-family: 'Fira Code Bold';
  font-size: 12px;
  line-height: 1.35;
}

.snippet-file {
  color: #607B96;
  font-family: 'Fira Code Retina';
  font-size: 11px;
}

.snippet-lang {
  padding: 2px 7px;
  border-radius: 4px;
  background-color: #142536;
  color: #43D9AD;
  font-family: 'Fira Code Retina';
  font-size: 10px;
}

.snippet-link {
  color: #819bff;
  font-family: 'Fira Code Retina';
  font-size: 11px;
  text-decoration: none;
}

.snippet-link:hover {
  color: #ffffff;
  text-decoration: underline;
}

.snippet-code {
  margin: 0;
  padding: 14px;
  overflow-x: auto;
  font-family: 'Fira Code Retina', monospace;
  font-size: 11.5px;
  line-height: 1.6;
  color: #b7cde3;
}

@media (max-width: 1024px) {
  #gists-content {
    padding: 0 20px 28px;
  }
}

.section-arrow {
  transition: 0.15s;
}

#section-content #contacts {
  padding: 0px 25px;
}
</style>
