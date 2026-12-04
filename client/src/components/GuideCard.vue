<script setup lang="ts">
import { computed } from 'vue'
import type { Guide } from '@utpost/shared'
import { formatDifficulty } from '../lib/format'
import { guidePicture } from '../lib/images'
import ResponsivePicture from './ResponsivePicture.vue'

const props = defineProps<{ guide: Guide }>()
const picture = computed(() => guidePicture(props.guide.hero_image))
</script>

<template>
  <article class="card">
    <ResponsivePicture
      :picture="picture"
      sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
    />
    <h3>
      <RouterLink :to="`/guider/${guide.slug}`">{{ guide.title }}</RouterLink>
    </h3>
    <p class="muted">
      {{ guide.region }} · {{ formatDifficulty(guide.difficulty) }} · {{ guide.length_km }} km
    </p>
  </article>
</template>

<style scoped>
.card {
  min-width: 0;
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 4px;
}
.card :deep(img) {
  width: 100%;
  height: auto;
  border-radius: 4px;
  aspect-ratio: 3/2;
}
.muted {
  color: #777;
  font-size: 14px;
}
</style>
