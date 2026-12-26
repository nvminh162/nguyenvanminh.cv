<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import VuePdfEmbed, { GlobalWorkerOptions } from 'vue-pdf-embed/dist/index.essential.mjs'
import 'vue-pdf-embed/dist/styles/annotationLayer.css'
import 'vue-pdf-embed/dist/styles/textLayer.css'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { cvUrl } from '@/cv'

GlobalWorkerOptions.workerSrc = workerUrl

const source = '/NguyenVanMinh_FullStack_CV.pdf'
const viewer = useTemplateRef('viewer')
const width = ref(0)
const zoom = ref(100)
const pageWidth = computed(() => Math.floor(width.value * zoom.value / 100))
const pages = ref(0)
const failed = ref(false)

function openPdf(event: MouseEvent | KeyboardEvent) {
  if (event.target instanceof Element && event.target.closest('a')) return
  if (event.type === 'click' && window.getSelection()?.isCollapsed === false) return
  window.location.assign(source)
}

const observer = new ResizeObserver(([entry]) => {
  if (entry) width.value = entry.contentRect.width
})
onMounted(() => observer.observe(viewer.value!))
onUnmounted(() => observer.disconnect())
</script>

<template>
  <div class="toolbar">
    <span role="status">{{ failed ? 'Unavailable' : pages ? `${pages} pages` : 'Loading…' }}</span>
    <button aria-label="Zoom out" :disabled="!pages || zoom <= 60" @click="zoom -= 20">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="10" cy="10" r="7" />
        <path d="M15 15l6 6M7 10h6" />
      </svg>
    </button>
    <output aria-label="Zoom">{{ zoom }}%</output>
    <button aria-label="Zoom in" :disabled="!pages || zoom >= 200" @click="zoom += 20">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="10" cy="10" r="7" />
        <path d="M15 15l6 6M7 10h6M10 7v6" />
      </svg>
    </button>
    <a :href="source" download aria-label="Download CV">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>
      <span>Download CV</span>
    </a>
  </div>

  <div ref="viewer" class="viewer" role="region" aria-label="CV preview">
    <p v-if="failed" role="alert">
      Couldn’t load the preview. <a :href="source">Open the PDF</a>
    </p>
    <VuePdfEmbed
      v-else-if="pageWidth"
      role="link"
      aria-label="Open original CV (PDF)"
      tabindex="0"
      :source="cvUrl"
      :width="pageWidth"
      text-layer
      annotation-layer
      @click="openPdf"
      @keydown.enter.self="openPdf"
      @loaded="pages = $event.numPages"
      @loading-failed="failed = true"
      @rendering-failed="failed = true"
    />
  </div>
</template>

<style scoped>
.toolbar,
.viewer {
  border: 1px solid light-dark(#dce1e8, #333);
  border-radius: 0.6rem;
  background: light-dark(white, #171717);
  box-shadow: 0 2px 4px #0f172a0d;
}

.toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.65rem;
  margin-bottom: 0.85rem;
  color: light-dark(#526178, #ababab);
  font-size: 0.8rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.toolbar > span {
  margin-right: auto;
}

output {
  width: 3rem;
  text-align: center;
}

button,
.toolbar a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.2rem;
  border-radius: 0.35rem;
}

button {
  width: 2.2rem;
  border: 1px solid light-dark(#dce1e8, #404040);
  color: light-dark(#172033, #e8e8e8);
  background: light-dark(white, #222);
  cursor: pointer;
}

button:hover:enabled {
  background: light-dark(#f1f5f9, #333);
}

button:disabled {
  opacity: 0.4;
  cursor: default;
}

.toolbar a {
  gap: 0.4rem;
  padding: 0 0.8rem;
  margin-left: 0.4rem;
  background: light-dark(#0f172a, #e8e8e8);
  color: light-dark(white, #171717);
  text-decoration: none;
}

svg {
  width: 1em;
  height: 1em;
  font-size: 1rem;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}

.viewer {
  max-height: 82dvh;
  overflow: auto;
  scrollbar-gutter: stable;
  padding: 0.8rem;
}

.vue-pdf-embed {
  color-scheme: only light;
  display: grid;
  width: max-content;
  margin: auto;
  gap: 1.2rem;
  cursor: pointer;
}

:deep(.textLayer span) {
  cursor: pointer;
}

:deep(.vue-pdf-embed__page) {
  box-shadow: 0 2px 10px #0f172a1a;
}

@media (max-width: 25rem) {
  .toolbar {
    gap: 0.25rem;
    padding: 0.5rem;
  }

  .toolbar a {
    margin: 0;
    padding: 0 0.5rem;
  }

  .viewer {
    padding: 0.45rem;
  }
}

@media (max-width: 23rem) {
  .toolbar a span {
    display: none;
  }
}
</style>
