<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import { trialScenes } from '../config/trial'

const props = defineProps<{
  sceneId: string
}>()

const scene = computed(() => trialScenes.find((item) => item.id === props.sceneId))
const titleId = computed(() =>
  scene.value ? `${scene.value.id}-detail-title` : 'trial-scene-detail-title',
)
const sceneNumber = computed(() => {
  const match = scene.value?.id.match(/(\d+)$/)
  return match ? match[1].padStart(2, '0') : '01'
})
const mediaStyle = computed<Record<string, string> | undefined>(() => {
  if (!scene.value) {
    return undefined
  }

  if (scene.value.media.kind === 'placeholder') {
    return { '--trial-scene-hue': String(scene.value.media.hue) }
  }

  return {
    '--trial-scene-object-position': scene.value.media.objectPosition ?? '50% 50%',
  }
})
</script>

<template>
  <section class="trial-scene-detail" :aria-labelledby="titleId">
    <nav class="trial-scene-detail__breadcrumb" aria-label="页面路径">
      <RouterLink to="/trial">试用</RouterLink>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{{ scene?.title ?? '未找到页面' }}</span>
    </nav>

    <template v-if="scene">
      <header class="trial-scene-detail__hero">
        <div class="trial-scene-detail__intro">
          <p class="trial-scene-detail__eyebrow">
            <span>{{ sceneNumber }}</span>
            应用场景
          </p>
          <h1 :id="`${scene.id}-detail-title`">{{ scene.title }}</h1>
          <p class="trial-scene-detail__lead">{{ scene.description }}</p>
          <p class="trial-scene-detail__meta">Edge 平台 · 场景能力展示</p>
        </div>

        <div class="trial-scene-row__media trial-scene-detail__media" :style="mediaStyle">
          <picture v-if="scene.media.kind === 'image'">
            <source
              v-if="scene.media.avif"
              :srcset="scene.media.avif"
              sizes="(max-width: 48rem) calc(100vw - 2rem), 52vw"
              type="image/avif"
            />
            <source
              v-if="scene.media.webp"
              :srcset="scene.media.webp"
              sizes="(max-width: 48rem) calc(100vw - 2rem), 52vw"
              type="image/webp"
            />
            <img
              :src="scene.media.src"
              :alt="scene.media.alt"
              sizes="(max-width: 48rem) calc(100vw - 2rem), 52vw"
              loading="eager"
              decoding="async"
              fetchpriority="high"
            />
          </picture>
          <div v-else class="trial-scene-placeholder" :style="mediaStyle" aria-hidden="true">
            <span class="trial-scene-placeholder__grid"></span>
            <span class="trial-scene-placeholder__orbit"></span>
            <span class="trial-scene-placeholder__signal"></span>
            <span class="trial-scene-placeholder__number">{{ sceneNumber }}</span>
          </div>

          <div
            v-if="scene.media.kind === 'image' && scene.media.overlay"
            class="trial-scene-visual-overlay"
            aria-hidden="true"
          >
            <span class="trial-scene-visual-overlay__label">
              {{ scene.media.overlay.label }}
            </span>
            <strong>{{ scene.media.overlay.value }}</strong>
            <span class="trial-scene-visual-overlay__status">
              <i></i>{{ scene.media.overlay.status }}
            </span>
            <span class="trial-scene-visual-overlay__caption">产品示意 · 合成数据</span>
          </div>
        </div>
      </header>

      <section class="trial-scene-detail__features" :aria-labelledby="`${scene.id}-features-title`">
        <header class="trial-scene-detail__features-heading">
          <div>
            <p class="trial-scene-detail__section-label">核心能力</p>
            <h2 :id="`${scene.id}-features-title`">功能介绍</h2>
          </div>
          <p>围绕现场信息汇集、过程理解与协同处置，建立清晰一致的场景工作视图。</p>
        </header>

        <ol class="trial-scene-detail__feature-grid">
          <li v-for="(feature, index) in scene.features" :key="feature.title">
            <span class="trial-scene-detail__feature-number" aria-hidden="true">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </li>
        </ol>
      </section>

      <div class="trial-scene-detail__actions">
        <RouterLink class="trial-scene-detail__back" to="/trial">
          <span aria-hidden="true">←</span>
          返回试用页
        </RouterLink>
      </div>
    </template>

    <template v-else>
      <header class="trial-scene-detail__hero trial-scene-detail__hero--empty">
        <div class="trial-scene-detail__intro">
          <p class="trial-scene-detail__eyebrow">页面提示</p>
          <h1 :id="titleId">未找到该功能介绍</h1>
          <p class="trial-scene-detail__lead">
            该介绍页面不存在或已调整，请返回试用页查看全部应用场景。
          </p>
        </div>
      </header>

      <div class="trial-scene-detail__actions">
        <RouterLink class="trial-scene-detail__back" to="/trial">
          <span aria-hidden="true">←</span>
          返回试用页
        </RouterLink>
      </div>
    </template>
  </section>
</template>
