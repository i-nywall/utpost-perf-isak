<script setup lang="ts">
import type { ResponsivePicture } from '../lib/images'

withDefaults(
  defineProps<{
    picture?: ResponsivePicture
    sizes: string
    alt?: string
    loading?: 'lazy' | 'eager'
    fetchpriority?: 'high' | 'low' | 'auto'
    imgClass?: string
  }>(),
  { alt: '', loading: 'lazy', fetchpriority: 'auto' },
)
</script>

<template>
  <picture v-if="picture">
    <source
      v-for="(srcset, format) in picture.sources"
      :key="format"
      :srcset="srcset"
      :type="`image/${format}`"
      :sizes="sizes"
    />
    <img
      :class="imgClass"
      :src="picture.img.src"
      :width="picture.img.w"
      :height="picture.img.h"
      :sizes="sizes"
      :alt="alt"
      :loading="loading"
      :fetchpriority="fetchpriority"
      decoding="async"
    />
  </picture>
</template>

<style scoped>
picture {
  display: block;
}
img {
  max-width: 100%;
  height: auto;
}
</style>
